import { initSparkLattice } from "./sparkLattice.js";
import { services } from "./data.js";

const sections = ["header", "hero", "services", "package", "cta", "footer"];
const app = document.getElementById("app");

const render = {
  services: () => {
    document.getElementById("services-grid").innerHTML = services.map(s => `
      <article class="card">
        <span class="card__icon">${s.icon}</span>
        <h3>${s.title}</h3>
        <p>${s.text}</p>
      </article>`).join("");
  },
  package: () => {
    document.getElementById("package-list").innerHTML =
      services.map((s, i) => `<li><span>${i + 1}</span>${s.title}</li>`).join("");
  }
};

async function loadSection(name) {
  const link = Object.assign(document.createElement("link"), { rel: "stylesheet", href: `css/${name}.css` });
  document.head.appendChild(link);

  const el = document.createElement("div");
  el.id = name;
  el.innerHTML = await (await fetch(`sections/${name}.html`)).text();
  return el;
}

const els = await Promise.all(sections.map(loadSection));
els.forEach(el => app.appendChild(el));
sections.forEach(name => render[name]?.());
initSparkLattice(document.getElementById("hero-bg"), { accent: "#7c3aed" });
