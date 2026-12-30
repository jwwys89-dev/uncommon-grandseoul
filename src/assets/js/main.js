// Header shadow on scroll, mobile menu, active section in nav, reading progress.
const header = document.querySelector(".site-header");
const bar = document.querySelector(".progress span");
const onScroll = () => {
  header && header.classList.toggle("scrolled", window.scrollY > 8);
  if (bar) {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
  }
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const btn = document.querySelector(".menu-btn");
const menu = document.getElementById("mobile-menu");
if (btn && menu) {
  const toggle = (open) => {
    btn.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
    document.body.classList.toggle("menu-open", open);
  };
  btn.addEventListener("click", () => toggle(menu.hidden));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggle(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && toggle(false));
}

// Highlight the nav link for the section currently on screen.
const links = [...document.querySelectorAll(".nav a[href*='#']")];
const targets = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
if ("IntersectionObserver" in window && targets.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        links.forEach((a) => a.classList.toggle("active", a.hash === "#" + en.target.id));
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  targets.forEach((t) => io.observe(t));
}

// Click-to-play YouTube: swap our thumbnail for the real player.
document.querySelectorAll(".yt").forEach((box) => {
  const a = box.querySelector(".yt-play");
  a && a.addEventListener("click", (e) => {
    e.preventDefault();
    const id = box.dataset.id;
    const lang = document.documentElement.lang === "ko" ? "ko" : "en"; // subtitles exist in these two
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&hl=${lang}&cc_load_policy=1&cc_lang_pref=${lang}`;
    f.title = a.getAttribute("aria-label") || "YouTube video";
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    f.allowFullscreen = true;
    box.innerHTML = "";
    box.appendChild(f);
    box.classList.add("is-playing");
  });
});

// Language menu: close it on an outside click or Escape.
document.querySelectorAll(".lang-menu").forEach((m) => {
  document.addEventListener("click", (e) => { if (!m.contains(e.target)) m.open = false; });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && m.open) { m.open = false; m.querySelector("summary").focus(); }
  });
});

// Copy buttons (WeChat ID on the Chinese pages).
document.querySelectorAll("[data-copy]").forEach((b) => {
  const label = b.querySelector("em");
  const text = label.textContent;
  b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch { return; }
    label.textContent = b.dataset.copied;
    setTimeout(() => { label.textContent = text; }, 2500);
  });
});
