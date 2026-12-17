const content = portfolioContent;
const byId = (id) => document.getElementById(id);
const setText = (id, value) => {
  byId(id).textContent = value;
};

document.title = `${content.name} — MBA Portfolio`;
document.querySelector(".wordmark").innerHTML = `${content.initials}<span>.</span>`;
document.querySelector(".site-footer .wordmark").innerHTML = `${content.initials}<span>.</span>`;
setText("availability", content.availability);
setText("intro", content.intro);
setText("location", content.location);
setText("program", content.program);
setText("about-lead", content.aboutLead);
setText("about-detail", content.aboutDetail);
setText("copyright", content.copyright);

const resumeLink = byId("resume-link");
resumeLink.href = content.resumeUrl;
byId("contact-link").href = `mailto:${content.email}`;

byId("strengths").innerHTML = content.strengths
  .map((strength) => `<span class="strength">${strength}</span>`)
  .join("");

byId("projects").innerHTML = content.projects
  .map(
    (project) => `
      <article class="project-card tone-${project.tone}">
        <div class="project-top"><span>${project.number} / ${project.category}</span><span class="project-arrow" aria-hidden="true">↗</span></div>
        <div class="project-art" aria-hidden="true"><span>${project.icon}</span><i></i><b></b></div>
        <div class="project-info">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <span class="project-result">${project.result}</span>
        </div>
      </article>`
  )
  .join("");

byId("experience-list").innerHTML = content.experience
  .map(
    (item) => `
      <article class="timeline-item">
        <span class="timeline-date">${item.dates}</span>
        <div><h3>${item.role}</h3><p class="timeline-org">${item.organization}</p><p class="timeline-detail">${item.detail}</p></div>
      </article>`
  )
  .join("");

byId("education").innerHTML = `
  <span class="education-label">EDUCATION</span>
  ${content.education
    .map(
      (item) => `
        <article class="education-item">
          <span class="education-year">${item.year}</span>
          <div><h3>${item.degree}</h3><p>${item.school}</p></div>
        </article>`
    )
    .join("")}`;

byId("social-links").innerHTML = content.socialLinks
  .map((link) => `<a href="${link.url}" target="_blank" rel="noreferrer">${link.label} <span aria-hidden="true">↗</span></a>`)
  .join("");

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  siteNav.classList.toggle("is-open", !isOpen);
});
siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    siteNav.classList.remove("is-open");
  }
});

const heroArt = document.querySelector(".hero-art");
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  heroArt.addEventListener("pointermove", (event) => {
    const bounds = heroArt.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroArt.style.setProperty("--tilt-x", `${-y * 9}deg`);
    heroArt.style.setProperty("--tilt-y", `${x * 9}deg`);
  });
  heroArt.addEventListener("pointerleave", () => {
    heroArt.style.setProperty("--tilt-x", "0deg");
    heroArt.style.setProperty("--tilt-y", "0deg");
  });
}
