// Highlight the nav item for the section in view
const links = document.querySelectorAll<HTMLAnchorElement>("[data-nav]");
const setActive = (id: string) =>
  links.forEach((a) => a.classList.toggle("active", a.dataset.nav === id));
setActive("about");
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
  { rootMargin: "-40% 0px -55% 0px" },
);
document
  .querySelectorAll("main section[id]")
  .forEach((section) => observer.observe(section));

// Soft spotlight that follows the cursor
window.addEventListener("pointermove", (e) => {
  document.documentElement.style.setProperty("--x", `${e.clientX}px`);
  document.documentElement.style.setProperty("--y", `${e.clientY}px`);
});

// Fetch the resume in the background when someone is about to click it
const resume = document.querySelector<HTMLAnchorElement>(".resume");
const prefetchResume = () => {
  if (!resume || document.querySelector("link[rel=prefetch]")) return;
  const link = document.createElement("link");
  link.rel = "prefetch";
  link.href = resume.href;
  document.head.append(link);
};
["pointerenter", "touchstart", "focus"].forEach((type) =>
  resume?.addEventListener(type, prefetchResume, { passive: true }),
);
