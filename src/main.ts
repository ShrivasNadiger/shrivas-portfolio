import { about, experience, profile, projects, skills } from "./data.ts";
import "./style.css";

const sections = ["about", "experience", "projects", "skills"] as const;

const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );

const tags = (list: string[]) =>
  `<ul class="tags" aria-label="Technologies">${list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;

const isSet = (v?: string) => !!v && !v.includes("[");

const nav = sections
  .map(
    (id) =>
      `<li><a href="#${id}" data-nav="${id}"><span class="line"></span>${id}</a></li>`,
  )
  .join("");

const socials = profile.socials
  .map(
    (s) =>
      `<li><a href="${esc(s.url)}" target="_blank" rel="noreferrer">${esc(s.label)}</a></li>`,
  )
  .join("");

const expHtml = experience
  .map(
    (e) => `
  <li class="card">
    <span class="date">${esc(e.date)}</span>
    <div class="body">
      <h3><a href="${esc(e.url || "#")}" target="_blank" rel="noreferrer">${esc(e.role)} · ${esc(e.company)} <span class="arrow"></span></a></h3>
      <p>${esc(e.desc)}</p>
      ${tags(e.tags)}
    </div>
  </li>`,
  )
  .join("");

const projHtml = projects
  .map((p) => {
    const localVideo = isSet(p.video) && /^\/.*\.(mp4|webm)$/i.test(p.video!);
    const media = localVideo
      ? `<video class="thumb" src="${esc(p.video!)}" ${isSet(p.image) ? `poster="${esc(p.image!)}"` : ""} controls muted playsinline preload="metadata" aria-label="Demo video of ${esc(p.title)}"></video>`
      : isSet(p.image)
        ? `<img class="thumb" src="${esc(p.image!)}" alt="Screenshot of ${esc(p.title)}" loading="lazy" />`
        : `<div class="thumb thumb-empty" aria-hidden="true">${esc(p.title.charAt(0))}</div>`;
    const links = [
      `<a class="btn" href="${esc(p.github)}" target="_blank" rel="noreferrer">GitHub ↗</a>`,
      isSet(p.demo)
        ? `<a class="btn" href="${esc(p.demo!)}" target="_blank" rel="noreferrer">Live demo ↗</a>`
        : "",
      isSet(p.video) && !localVideo
        ? `<a class="btn" href="${esc(p.video!)}" target="_blank" rel="noreferrer">▶ Demo video</a>`
        : "",
    ].join("");
    return `
  <li class="card">
    <span class="date">${esc(p.label)}</span>
    <div class="body">
      <h3><a href="${esc(p.github)}" target="_blank" rel="noreferrer">${esc(p.title)} <span class="arrow"></span></a></h3>
      <p>${esc(p.desc)}</p>
      ${tags(p.tags)}
      <div class="links">${links}</div>
      ${media}
    </div>
  </li>`;
  })
  .join("");

const skillHtml = skills
  .map(
    (g) => `
  <li class="card">
    <span class="date">${esc(g.group)}</span>
    <div class="body">${tags(g.items)}</div>
  </li>`,
  )
  .join("");

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
<a class="skip" href="#content">Skip to content</a>
<div class="wrap">
  <header class="side">
    <div>
      <h1><a href="/">${esc(profile.name)}</a></h1>
      <h2>${esc(profile.title)}</h2>
      <p class="tagline">${esc(profile.tagline)}</p>
      <nav aria-label="Sections"><ul>${nav}</ul></nav>
    </div>
    <div class="side-foot">
      <ul class="socials">${socials}<li><a href="mailto:${esc(profile.email)}">Email</a></li></ul>
      <a class="resume" href="${esc(profile.resume)}" target="_blank" rel="noreferrer">View resume</a>
    </div>
  </header>
  <main id="content">
    <section id="about" aria-label="About">
      <h2 class="sec-title">About</h2>
      ${about.map((p) => `<p>${p}</p>`).join("")}
    </section>
    <section id="experience" aria-label="Experience">
      <h2 class="sec-title">Experience</h2>
      <ol class="list">${expHtml}</ol>
    </section>
    <section id="projects" aria-label="Projects">
      <h2 class="sec-title">Projects</h2>
      <ol class="list">${projHtml}</ol>
    </section>
    <section id="skills" aria-label="Skills">
      <h2 class="sec-title">Skills</h2>
      <ul class="list">${skillHtml}</ul>
    </section>
    <footer class="foot">Designed &amp; built by ${esc(profile.name)} · © ${new Date().getFullYear()}</footer>
  </main>
</div>`;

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
sections.forEach((id) => observer.observe(document.getElementById(id)!));

// Soft spotlight that follows the cursor
window.addEventListener("pointermove", (e) => {
  document.documentElement.style.setProperty("--x", `${e.clientX}px`);
  document.documentElement.style.setProperty("--y", `${e.clientY}px`);
});
