/* Page behavior: renders data from data.js, mobile menu, contact form. */
const $ = (s) => document.querySelector(s);

const serviceItem = ([name, desc, price]) =>
  `<li><div><h4>${name}</h4><p>${desc}</p></div><span class="price">${price}</span></li>`;

function renderCategories(target, full) {
  target.innerHTML = BV.categories.map((c) => `
    <section class="cat" id="${c.id}">
      <div class="cat-head"><h3>${c.title}</h3><p>${c.blurb}</p></div>
      ${full
        ? `<ul class="items">${c.items.map(serviceItem).join("")}</ul>`
        : `<p class="names">${c.items.map((i) => i[0]).join(", ")}.</p><a class="link" href="services.html#${c.id}">See ${c.title.toLowerCase()} services</a>`}
    </section>`).join("");
}

function renderPackages(target) {
  target.innerHTML = BV.packages.map((p) => `
    <article class="pack${p.featured ? " featured" : ""}">
      ${p.featured ? '<span class="badge">Most chosen</span>' : ""}
      <h3>${p.name}</h3><p class="fit">${p.fit}</p>
      <p class="cost"><strong>${p.price}</strong> ${p.per}</p>
      <ul>${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
      <a class="btn${p.featured ? "" : " ghost"}" href="contact.html?plan=${p.name}">Choose ${p.name}</a>
    </article>`).join("");
}

if ($("#categories-root")) renderCategories($("#categories-root"), document.body.dataset.full === "true");
if ($("#packages-root")) renderPackages($("#packages-root"));
if ($("#steps-root")) $("#steps-root").innerHTML = BV.steps.map(([t, d], i) =>
  `<li><span>${i + 1}</span><h4>${t}</h4><p>${d}</p></li>`).join("");

const menuBtn = $(".menu-btn");
menuBtn.addEventListener("click", () => {
  const open = $("#nav").classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

const interest = $("#interest");
if (interest) {
  const group = (label, opts) => `<optgroup label="${label}">${opts.map((o) => `<option>${o}</option>`).join("")}</optgroup>`;
  interest.innerHTML = group("Packages", BV.packages.map((p) => p.name + " package")) +
    BV.categories.map((c) => group(c.title, c.items.map((i) => i[0]))).join("");
  const plan = new URLSearchParams(location.search).get("plan");
  if (plan) interest.value = plan + " package";
  $("#contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    $("#form-status").textContent = `Thanks, ${e.target.name.value}. This is a demo, so nothing was sent. A real form would reach us within one working day.`;
    e.target.reset();
  });
}
