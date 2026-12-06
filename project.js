document.addEventListener("DOMContentLoaded", () => {
  const projects = window.portfolioProjects || [];
  const id = new URLSearchParams(window.location.search).get("id");
  const project = projects.find((item) => item.id === id);
  const pageTitle = document.querySelector("title");
  const setText = (selector, value) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = value;
  };

  if (!project) {
    setText("#project-type", "PROJECT COLLECTION");
    setText("#project-name", "That project isn’t here yet.");
    setText("#project-description", "Choose a case study from the portfolio to explore its problem, architecture, technologies, and features.");
    document.querySelector("#repo-link").hidden = true;
    document.querySelector("#case-art").hidden = true;
    document.querySelectorAll(".case-block").forEach((block) => { block.hidden = true; });
    pageTitle.textContent = "Project not found — Kennedy Mwangi";
    return;
  }

  pageTitle.textContent = `${project.name} — Kennedy Mwangi`;
  document.querySelector('meta[name="description"]').content = project.description;
  setText("#project-type", project.type.toUpperCase());
  setText("#project-name", project.name);
  setText("#project-description", project.description);
  setText("#project-meta-name", project.name);
  setText("#project-year", project.year);
  setText("#project-meta-type", project.type);
  setText("#project-problem", project.problem);
  setText("#project-architecture", project.architecture);
  setText("#project-initials", project.initials || "KN");
  document.querySelector("#repo-link").href = `https://github.com/kenndiki02-design/${encodeURIComponent(project.repo)}`;
  if (project.live) {
    const liveLink = document.querySelector("#live-link");
    liveLink.href = project.live;
    liveLink.hidden = false;
  }
  document.querySelector("#project-technologies").innerHTML = project.technologies.map((technology) => `<span>${technology}</span>`).join("");
  document.querySelector("#project-features").innerHTML = project.features.map((feature) => `<li>${feature}</li>`).join("");

  const themeToggle = document.querySelector(".theme-toggle");
  const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    themeToggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
    themeToggle.querySelector(".theme-label").textContent = theme === "dark" ? "Light" : "Dark";
  };
  try {
    applyTheme(localStorage.getItem("portfolio-theme") || "dark");
  } catch (error) {
    console.warn("Theme preference could not be loaded.", error);
    applyTheme("dark");
  }
  themeToggle.addEventListener("click", () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(theme);
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (error) {
      console.warn("Theme preference could not be saved.", error);
    }
  });
});
