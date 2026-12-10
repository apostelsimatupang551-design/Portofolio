document.documentElement.classList.add("js-enabled");

const projectData = {
  cyber: {
    title: "Cyber Gyzn",
    category: "WEB APPLICATION / CONCEPT",
    description: "Konsep dashboard keamanan untuk memantau aktivitas dan mengelola informasi secara terpusat. Area ini bisa diperbarui dengan detail proyek, teknologi, dan tautan demo yang sebenarnya.",
    technologies: ["HTML", "CSS", "JavaScript", "Dashboard UI"],
    preview: "cyber",
  },
  article: {
    title: "Bot Generate Artikel",
    category: "WEB TOOL / CONCEPT",
    description: "Konsep aplikasi untuk membantu menyusun dan mengelola draft artikel dalam satu alur kerja. Tambahkan detail proses dan fitur sesuai implementasi proyek Anda.",
    technologies: ["Python", "HTML", "CSS", "JavaScript"],
    preview: "article",
  },
  student: {
    title: "Database Siswa",
    category: "WEB APPLICATION / CONCEPT",
    description: "Konsep platform untuk melihat dan mengelola informasi siswa melalui antarmuka yang sederhana. Bagian ini disiapkan untuk menjelaskan tujuan dan kontribusi proyek.",
    technologies: ["HTML", "CSS", "JavaScript", "Database"],
    preview: "student",
  },
};

const roleWords = ["Web Development", "Software Engineering", "Creative Problem Solving"];
const roleText = document.querySelector("#role-text");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let roleIndex = 0;
let soundEnabled = false;

function playInterfaceSound() {
  if (!soundEnabled) return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  const context = new AudioContextClass();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = 620;
  gain.gain.setValueAtTime(0.035, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.08);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.08);
  oscillator.onended = () => context.close();
}

window.setInterval(() => {
  if (!roleText || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  roleText.classList.add("is-changing");
  window.setTimeout(() => {
    roleIndex = (roleIndex + 1) % roleWords.length;
    roleText.textContent = roleWords[roleIndex];
    roleText.classList.remove("is-changing");
  }, 180);
}, 3200);

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle?.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Tutup navigasi" : "Buka navigasi");
  mainNav?.classList.toggle("is-open", open);
});
mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Buka navigasi");
    mainNav.classList.remove("is-open");
  });
});

const commandPalette = document.querySelector(".command-palette");
const commandSearch = document.querySelector("#command-search");
const commandItems = [...document.querySelectorAll(".command-item")];
const commandEmpty = document.querySelector(".command-empty");
const commandOpenButton = document.querySelector(".command-open");
let activeCommandIndex = 0;
let commandReturnFocus;

function visibleCommandItems() {
  return commandItems.filter((item) => !item.hidden);
}

function setActiveCommand(index) {
  const visibleItems = visibleCommandItems();
  if (!visibleItems.length) return;
  activeCommandIndex = (index + visibleItems.length) % visibleItems.length;
  commandItems.forEach((item) => item.classList.toggle("is-active", item === visibleItems[activeCommandIndex]));
}

function openCommandPalette() {
  if (!commandPalette || commandPalette.open) return;
  commandReturnFocus = document.activeElement;
  commandPalette.showModal();
  commandSearch.value = "";
  commandItems.forEach((item) => { item.hidden = false; });
  commandEmpty.hidden = true;
  setActiveCommand(0);
  commandSearch.focus();
}

commandOpenButton?.addEventListener("click", openCommandPalette);
commandSearch?.addEventListener("input", () => {
  const query = commandSearch.value.trim().toLocaleLowerCase();
  commandItems.forEach((item) => {
    item.hidden = !item.dataset.search.includes(query);
  });
  const hasResults = visibleCommandItems().length > 0;
  commandEmpty.hidden = hasResults;
  setActiveCommand(0);
});
commandSearch?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    setActiveCommand(activeCommandIndex + (event.key === "ArrowDown" ? 1 : -1));
  } else if (event.key === "Enter") {
    event.preventDefault();
    visibleCommandItems()[activeCommandIndex]?.click();
  }
});
commandItems.forEach((item) => {
  item.addEventListener("click", () => {
    const target = document.querySelector(item.dataset.target);
    if (!target) return;
    commandPalette.close();
    history.pushState(null, "", item.dataset.target);
    target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    playInterfaceSound();
  });
});
commandPalette?.addEventListener("click", (event) => {
  if (event.target === commandPalette) commandPalette.close();
});
commandPalette?.addEventListener("close", () => {
  commandReturnFocus?.focus();
});
window.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (commandPalette.open) commandPalette.close();
    else openCommandPalette();
    return;
  }
  const target = event.target;
  const isEditing = target instanceof HTMLElement && (target.isContentEditable || target.matches("input, textarea, select"));
  if (!commandPalette.open && event.key === "/" && !isEditing && !event.altKey && !event.ctrlKey && !event.metaKey) {
    event.preventDefault();
    openCommandPalette();
  }
});

const scrollProgressBar = document.querySelector("#scroll-progress-bar");
const backToTopButton = document.querySelector(".back-to-top");
let scrollUiFrame = 0;
function updateScrollUi() {
  scrollUiFrame = 0;
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight)) : 0;
  scrollProgressBar.style.transform = `scaleX(${progress})`;
  const shouldShowBackToTop = window.scrollY > 480;
  backToTopButton.classList.toggle("is-visible", shouldShowBackToTop);
  backToTopButton.setAttribute("aria-hidden", String(!shouldShowBackToTop));
}
function scheduleScrollUiUpdate() {
  if (!scrollUiFrame) scrollUiFrame = window.requestAnimationFrame(updateScrollUi);
}
window.addEventListener("scroll", scheduleScrollUiUpdate, { passive: true });
window.addEventListener("resize", scheduleScrollUiUpdate, { passive: true });
backToTopButton?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
});
updateScrollUi();

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-link")];
const activeSectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => activeSectionObserver.observe(section));

const portfolioTabs = [...document.querySelectorAll(".portfolio-tab")];
portfolioTabs.forEach((tab, index) => {
  tab.setAttribute("tabindex", index === 0 ? "0" : "-1");
  tab.addEventListener("click", () => {
    const target = tab.dataset.panel;
    portfolioTabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("is-selected", selected);
      item.setAttribute("aria-selected", String(selected));
      item.setAttribute("tabindex", selected ? "0" : "-1");
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      const selected = panel.id === `panel-${target}`;
      panel.classList.toggle("is-visible", selected);
      panel.hidden = !selected;
    });
    playInterfaceSound();
  });
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + portfolioTabs.length) % portfolioTabs.length;
    portfolioTabs[nextIndex].focus();
    portfolioTabs[nextIndex].click();
  });
});

const projectDialog = document.querySelector("#project-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogCategory = document.querySelector("#dialog-category");
const dialogTags = document.querySelector("#dialog-tags");
const dialogPreview = document.querySelector("#dialog-preview");

function openProject(projectId) {
  const project = projectData[projectId];
  if (!project || !projectDialog) return;
  dialogTitle.textContent = project.title;
  dialogDescription.textContent = project.description;
  dialogCategory.textContent = project.category;
  dialogTags.replaceChildren(...project.technologies.map((technology) => {
    const tag = document.createElement("span");
    tag.textContent = technology;
    return tag;
  }));
  const preview = document.createElement("div");
  preview.className = `mock-window mock-window--${project.preview}`;
  if (project.preview === "cyber") {
    preview.innerHTML = '<i></i><i></i><i></i><b>CYBER GYZN</b><em>SECURITY DASHBOARD</em><span class="mock-bars"><i></i><i></i><i></i><i></i></span>';
  } else if (project.preview === "article") {
    preview.innerHTML = '<i></i><i></i><i></i><b>ARTICLE STUDIO</b><strong>Ide menjadi<br>artikel.</strong><span class="mock-lines"></span>';
  } else {
    preview.innerHTML = '<i></i><i></i><i></i><b>STUDENT DATA</b><strong>Data siswa</strong><span class="mock-input"></span><span class="mock-action"></span>';
  }
  dialogPreview.replaceChildren(preview);
  projectDialog.showModal();
  document.body.classList.add("dialog-open");
  playInterfaceSound();
}

document.querySelectorAll(".project-open").forEach((button) => {
  button.addEventListener("click", () => openProject(button.dataset.project));
});
document.querySelector(".dialog-close")?.addEventListener("click", () => projectDialog?.close());
document.querySelector(".dialog-back")?.addEventListener("click", (event) => {
  event.preventDefault();
  projectDialog?.close();
  document.querySelector("#portfolio")?.scrollIntoView({ behavior: "smooth" });
});
projectDialog?.addEventListener("click", (event) => {
  if (event.target === projectDialog) projectDialog.close();
});
projectDialog?.addEventListener("close", () => document.body.classList.remove("dialog-open"));

const contactForm = document.querySelector("#contact-form");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const formData = new FormData(contactForm);
  const subject = `Pesan portfolio dari ${formData.get("name")}`;
  const body = `Nama: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`;
  document.querySelector("#contact-status").textContent = "Aplikasi email akan dibuka untuk mengirim pesan.";
  window.location.href = `mailto:apostelsimatupang551@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

const commentStorageKey = "apostel-portfolio-comments-v1";
const commentList = document.querySelector("#comment-list");
const commentCount = document.querySelector("#comment-count");
const commentForm = document.querySelector("#comment-form");
const photoInput = document.querySelector("#comment-photo");
const fileName = document.querySelector("#file-name");

function readComments() {
  try {
    const saved = JSON.parse(localStorage.getItem(commentStorageKey) || "[]");
    return Array.isArray(saved) ? saved.filter((item) => item && typeof item.name === "string" && typeof item.comment === "string") : [];
  } catch (error) {
    console.error("Komentar tersimpan tidak dapat dibaca.", error);
    return [];
  }
}

function renderComments() {
  const comments = readComments();
  commentCount.textContent = `(${comments.length})`;
  commentList.replaceChildren();
  comments.slice().reverse().forEach((comment) => {
    const item = document.createElement("article");
    item.className = "comment-item";
    const avatar = document.createElement("span");
    avatar.className = "comment-avatar";
    avatar.textContent = comment.name.trim().charAt(0).toUpperCase() || "?";
    const body = document.createElement("div");
    body.className = "comment-body";
    const name = document.createElement("strong");
    name.textContent = comment.name;
    const text = document.createElement("p");
    text.textContent = comment.comment;
    body.append(name, text);
    const remove = document.createElement("button");
    remove.className = "comment-delete";
    remove.type = "button";
    remove.setAttribute("aria-label", `Hapus komentar dari ${comment.name}`);
    remove.textContent = "×";
    remove.addEventListener("click", () => {
      const next = readComments().filter((saved) => saved.id !== comment.id);
      localStorage.setItem(commentStorageKey, JSON.stringify(next));
      renderComments();
    });
    item.append(avatar, body, remove);
    commentList.append(item);
  });
}

photoInput?.addEventListener("change", () => {
  const file = photoInput.files?.[0];
  if (!file) {
    fileName.textContent = "Belum ada foto dipilih";
    return;
  }
  if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
    photoInput.value = "";
    fileName.textContent = "Pilih file gambar berukuran maksimal 5 MB.";
    return;
  }
  fileName.textContent = `${file.name} dipilih (foto tidak diunggah).`;
});

commentForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!commentForm.reportValidity()) return;
  const formData = new FormData(commentForm);
  const comment = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name: String(formData.get("name")).trim(),
    comment: String(formData.get("comment")).trim(),
  };
  if (!comment.name || !comment.comment) return;
  const comments = readComments();
  comments.push(comment);
  try {
    localStorage.setItem(commentStorageKey, JSON.stringify(comments));
  } catch (error) {
    console.error("Komentar tidak dapat disimpan ke browser.", error);
    fileName.textContent = "Komentar gagal disimpan. Periksa ruang penyimpanan browser.";
    return;
  }
  commentForm.reset();
  fileName.textContent = "Belum ada foto dipilih";
  renderComments();
  playInterfaceSound();
});

document.querySelector(".sound-toggle")?.addEventListener("click", (event) => {
  soundEnabled = !soundEnabled;
  const button = event.currentTarget;
  button.setAttribute("aria-pressed", String(soundEnabled));
  button.setAttribute("aria-label", soundEnabled ? "Matikan suara antarmuka" : "Aktifkan suara antarmuka");
  if (soundEnabled) playInterfaceSound();
});

const musicTracks = [
  {
    title: "Focus Mode",
    style: "Lo-fi ambient · 78 BPM",
    art: "FOCUS\nFLOW",
    artClass: "playlist-art--focus",
    bpm: 78,
    third: 3,
    roots: [48, 53, 55, 50],
    scale: [0, 3, 5, 7, 10, 12, 15, 17, 19, 22, 24],
    melody: [-1, 4, 6, -1, 7, 5, 4, -1, 2, 4, 5, 7, -1, 6, 4, -1],
  },
  {
    title: "Creative Flow",
    style: "Dreamy synth · 94 BPM",
    art: "CREATIVE\nFLOW",
    artClass: "playlist-art--flow",
    bpm: 94,
    third: 4,
    roots: [48, 55, 53, 57],
    scale: [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24],
    melody: [7, -1, 5, 4, -1, 2, 4, -1, 7, 9, 7, -1, 4, 2, 0, -1],
  },
  {
    title: "Pixel Sunset",
    style: "Retro wave · 88 BPM",
    art: "PIXEL\nSUNSET",
    artClass: "playlist-art--sunset",
    bpm: 88,
    third: 3,
    roots: [45, 52, 48, 55],
    scale: [0, 3, 5, 7, 10, 12, 15, 17, 19, 22, 24],
    melody: [0, 4, -1, 6, 7, -1, 5, 4, -1, 2, 4, 7, -1, 6, 4, 2],
  },
];
const musicPlayer = document.querySelector("#music-player");
const musicTrackTitle = document.querySelector("#music-track-title");
const musicTrackStyle = document.querySelector("#music-track-style");
const musicArt = document.querySelector(".playlist-art");
const musicArtTitle = document.querySelector("#music-art-title");
const musicPlayButton = document.querySelector(".music-play");
const musicStatus = document.querySelector("#music-status");
const musicProgress = document.querySelector("#music-progress");
const musicVolume = document.querySelector("#music-volume");
let selectedMusicTrack = 0;
let musicAudioContext;
let musicMasterGain;
let musicTimer = 0;
let musicStep = 0;
let musicBar = 0;
let nextMusicStepAt = 0;

function showMusicTrack() {
  const track = musicTracks[selectedMusicTrack];
  musicTrackTitle.textContent = track.title;
  musicTrackStyle.textContent = track.style;
  musicArtTitle.textContent = track.art;
  musicArt.classList.remove(...musicTracks.map((item) => item.artClass));
  musicArt.classList.add(track.artClass);
  musicProgress.style.width = "0%";
  if (!musicTimer) musicStatus.textContent = "Dipilih · tekan putar";
}

function playMusicNote(midiNote, startAt, duration, volume, waveform) {
  const oscillator = musicAudioContext.createOscillator();
  const envelope = musicAudioContext.createGain();
  const frequency = 440 * Math.pow(2, (midiNote - 69) / 12);
  oscillator.type = waveform;
  oscillator.frequency.setValueAtTime(frequency, startAt);
  envelope.gain.setValueAtTime(0.0001, startAt);
  envelope.gain.linearRampToValueAtTime(volume, startAt + Math.min(0.08, duration / 3));
  envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  oscillator.connect(envelope);
  envelope.connect(musicMasterGain);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + 0.02);
}

function scheduleMusic() {
  if (!musicAudioContext || musicAudioContext.state !== "running") return;
  const track = musicTracks[selectedMusicTrack];
  const beat = 60 / track.bpm;
  const stepDuration = beat / 4;
  if (nextMusicStepAt < musicAudioContext.currentTime) {
    nextMusicStepAt = musicAudioContext.currentTime + 0.02;
  }
  while (nextMusicStepAt < musicAudioContext.currentTime + 0.14) {
    const root = track.roots[musicBar % track.roots.length];
    if (musicStep === 0) {
      [root + 12, root + 12 + track.third, root + 19].forEach((note) => {
        playMusicNote(note, nextMusicStepAt, beat * 3.8, 0.022, "sine");
      });
    }
    if (musicStep % 4 === 0) {
      playMusicNote(root - 12, nextMusicStepAt, beat * 0.75, 0.07, "triangle");
    }
    const melodyNote = track.melody[musicStep];
    if (melodyNote >= 0) {
      playMusicNote(root + 12 + track.scale[melodyNote], nextMusicStepAt, stepDuration * 2.2, 0.045, "triangle");
    }
    musicProgress.style.width = `${(musicStep / track.melody.length) * 100}%`;
    nextMusicStepAt += stepDuration;
    musicStep += 1;
    if (musicStep === track.melody.length) {
      musicStep = 0;
      musicBar += 1;
    }
  }
}

async function startMusic() {
  try {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) throw new Error("Browser ini belum mendukung Web Audio.");
    if (!musicAudioContext) {
      musicAudioContext = new AudioContextConstructor();
      musicMasterGain = musicAudioContext.createGain();
      musicMasterGain.gain.value = Number(musicVolume.value) / 100 * 0.22;
      musicMasterGain.connect(musicAudioContext.destination);
    }
    await musicAudioContext.resume();
    if (musicAudioContext.state !== "running") throw new Error("Audio belum dapat dijalankan oleh browser.");
    musicStep = 0;
    musicBar = 0;
    nextMusicStepAt = musicAudioContext.currentTime + 0.04;
    musicTimer = window.setInterval(scheduleMusic, 25);
    musicPlayer.classList.add("is-playing");
    musicPlayButton.textContent = "Ⅱ";
    musicPlayButton.setAttribute("aria-label", "Jeda musik");
    musicPlayButton.setAttribute("aria-pressed", "true");
    musicStatus.textContent = "Sedang diputar · musik original";
  } catch (error) {
    console.error("Musik portofolio tidak dapat diputar.", error);
    musicStatus.textContent = error instanceof Error ? error.message : "Musik tidak dapat diputar.";
  }
}

function stopMusic() {
  window.clearInterval(musicTimer);
  musicTimer = 0;
  musicPlayer.classList.remove("is-playing");
  musicPlayButton.textContent = "▶";
  musicPlayButton.setAttribute("aria-label", "Putar musik");
  musicPlayButton.setAttribute("aria-pressed", "false");
  musicStatus.textContent = "Dijeda";
  if (musicAudioContext?.state === "running") {
    musicAudioContext.suspend().catch((error) => {
      console.error("Musik portofolio tidak dapat dijeda.", error);
      musicStatus.textContent = "Musik tidak dapat dijeda.";
    });
  }
}

musicPlayButton?.addEventListener("click", () => {
  if (musicTimer) stopMusic();
  else startMusic();
});
document.querySelectorAll(".music-track-change").forEach((button) => {
  button.addEventListener("click", () => {
    const wasPlaying = Boolean(musicTimer);
    selectedMusicTrack = (selectedMusicTrack + Number(button.dataset.direction) + musicTracks.length) % musicTracks.length;
    showMusicTrack();
    playInterfaceSound();
    if (wasPlaying) {
      musicStep = 0;
      musicBar = 0;
      nextMusicStepAt = musicAudioContext.currentTime + 0.04;
    }
  });
});
musicVolume?.addEventListener("input", () => {
  if (musicMasterGain && musicAudioContext) {
    musicMasterGain.gain.setTargetAtTime(Number(musicVolume.value) / 100 * 0.22, musicAudioContext.currentTime, 0.03);
  }
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in-view");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-in-view"));
}

if (!reducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      card.style.setProperty("--spot-x", `${x * 100}%`);
      card.style.setProperty("--spot-y", `${y * 100}%`);
      card.style.setProperty("--tilt-x", `${(x - 0.5) * 7}deg`);
      card.style.setProperty("--tilt-y", `${(0.5 - y) * 7}deg`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.style.setProperty("--spot-x", "50%");
      card.style.setProperty("--spot-y", "50%");
    });
  });
}

const canvas = document.querySelector("#starfield");
const canvasContext = canvas?.getContext("2d");
let stars = [];
let animationFrame = 0;
function resizeStarfield() {
  if (!canvas || !canvasContext) return;
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * pixelRatio);
  canvas.height = Math.floor(window.innerHeight * pixelRatio);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  canvasContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  const count = Math.min(115, Math.floor((window.innerWidth * window.innerHeight) / 8500));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: Math.random() * 1.25 + .25,
    alpha: Math.random() * .55 + .15,
    phase: Math.random() * Math.PI * 2,
  }));
}
function drawStarfield(time = 0) {
  if (!canvasContext) return;
  canvasContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  stars.forEach((star) => {
    const twinkle = reducedMotion ? 1 : .7 + Math.sin(time / 1200 + star.phase) * .3;
    canvasContext.beginPath();
    canvasContext.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    canvasContext.fillStyle = `rgba(218, 232, 255, ${star.alpha * twinkle})`;
    canvasContext.fill();
  });
  if (!reducedMotion) animationFrame = window.requestAnimationFrame(drawStarfield);
}
if (canvasContext) {
  resizeStarfield();
  drawStarfield();
  window.addEventListener("resize", () => {
    window.cancelAnimationFrame(animationFrame);
    resizeStarfield();
    drawStarfield();
  }, { passive: true });
}

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
renderComments();
