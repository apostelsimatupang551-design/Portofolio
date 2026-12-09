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

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
