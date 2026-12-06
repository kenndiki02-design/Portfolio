document.addEventListener("DOMContentLoaded", () => {
  const projectData = window.portfolioProjects || [];
  const featured = document.querySelector("#featured-projects");
  const repositoryList = document.querySelector("#all-repositories");
  const themeToggle = document.querySelector(".theme-toggle");
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  const owner = "kenndiki02-design";

  if (featured) {
    featured.innerHTML = projectData.filter((project) => project.featured).map((project) => `
      <article class="project-card">
        <a class="project-visual" href="project.html?id=${encodeURIComponent(project.id)}" aria-label="View ${project.name} case study">
          <span class="visual-mark">${project.initials}</span><span class="visual-open" aria-hidden="true">↗</span>
        </a>
        <div class="project-info"><div><p class="project-type">${project.type}</p><h3><a href="project.html?id=${encodeURIComponent(project.id)}">${project.name}</a></h3></div><span class="project-year">${project.year}</span></div>
        <p class="project-description">${project.description}</p>
        <div class="project-links"><a href="project.html?id=${encodeURIComponent(project.id)}">Read case study <span aria-hidden="true">↗</span></a><a href="https://github.com/${owner}/${encodeURIComponent(project.repo)}" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>${project.live ? `<a href="${project.live}" target="_blank" rel="noreferrer">Live site <span aria-hidden="true">↗</span></a>` : ""}</div>
      </article>`).join("");
  }

  if (repositoryList) {
    repositoryList.innerHTML = projectData.map((project) => `
      <a class="repo-item" href="https://github.com/${owner}/${encodeURIComponent(project.repo)}" target="_blank" rel="noreferrer">
        <span class="repo-icon" aria-hidden="true"></span><span class="repo-name">${project.name}</span><span class="repo-type">${project.type}</span><span class="repo-arrow" aria-hidden="true">↗</span>
      </a>`).join("");
  }

  const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    if (themeToggle) {
      const nextTheme = theme === "dark" ? "light" : "dark";
      themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
      themeToggle.setAttribute("title", `Switch to ${nextTheme} theme`);
      themeToggle.querySelector(".theme-label").textContent = nextTheme === "light" ? "Light" : "Dark";
    }
  };
  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  } catch (error) {
    console.warn("Theme preference could not be loaded.", error);
  }
  applyTheme(savedTheme);
  themeToggle?.addEventListener("click", () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(theme);
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (error) {
      console.warn("Theme preference could not be saved.", error);
    }
  });

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    nav?.classList.toggle("is-open", !isOpen);
  });
  nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
  }));

});
