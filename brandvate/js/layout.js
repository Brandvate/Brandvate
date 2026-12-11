/* Shared header and footer, injected on every page so they are written once. */
(function () {
const links = [["index.html", "Home"], ["about.html", "About Us"], ["services.html", "Services"], ["packages.html", "Packages"], ["contact.html", "Contact"]];
  const page = location.pathname.split("/").pop() || "index.html";
  const nav = links.map(([href, label]) =>
    `<a href="${href}"${href === page ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  document.getElementById("site-header").innerHTML = `
    <div class="wrap bar">
      <a class="brand" href="index.html"><span class="mark"><img src="assets/logo.png" alt=""></span>BrandVate</a>
      <button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>
      <nav id="nav">${nav}<a class="btn small" href="contact.html">Book a free call</a></nav>
    </div>`;
  document.getElementById("site-footer").innerHTML = `
    <div class="wrap foot">
      <div><a class="brand" href="index.html"><span class="mark"><img src="assets/logo.png" alt=""></span>BrandVate</a>
        <p>Brand, website, SEO and marketing from one team.</p></div>
      <div>${nav}</div>
      <div><p>hello@brandvate.example</p><p>+1 (555) 013-0420</p><p class="fine">Demo website. All names, prices and contact details are placeholders.</p></div>
    </div>`;
})();
