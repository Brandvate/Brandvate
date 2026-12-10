/* BrandVate content: services, packages and process steps. Edit here to update every page. */
const BV = {
  categories: [
    { id: "brand", title: "Brand identity", blurb: "The foundation: how your business looks, sounds and feels.", items: [
      ["Logo design", "Three concepts, two revision rounds, full file set.", "From $350"],
      ["Brand guidelines", "Colors, type, voice and usage rules in one document.", "From $600"],
      ["Collateral & packaging", "Cards, decks, social templates and print-ready packaging.", "From $450"] ] },
    { id: "web", title: "Website building", blurb: "Fast, mobile-first sites that turn visitors into enquiries.", items: [
      ["Business website", "Up to 8 custom-designed pages with a simple editor.", "From $1,200"],
      ["E-commerce store", "Catalog, payments, shipping and order emails.", "From $2,500"],
      ["Landing pages", "Single-purpose pages built for ad campaigns.", "From $400"],
      ["Care plan", "Hosting, updates, backups and monthly fixes.", "From $90/mo"] ] },
    { id: "seo", title: "SEO, basic to advanced", blurb: "Get found by the people already searching for you.", items: [
      ["SEO audit & setup", "Keyword map, on-page fixes, Search Console and Analytics.", "From $500"],
      ["Local SEO", "Google Business Profile, citations and review growth.", "From $300/mo"],
      ["Technical SEO", "Speed, crawl, schema and Core Web Vitals work.", "From $700"],
      ["Content & link building", "Monthly articles and earned backlinks from relevant sites.", "From $1,100/mo"] ] },
    { id: "marketing", title: "Marketing & growth", blurb: "Bring the right people in and keep them coming back.", items: [
      ["Social media management", "Content calendar, posting, community replies.", "From $700/mo"],
      ["Paid ads", "Google, Meta and LinkedIn campaigns (ad spend separate).", "From $600/mo"],
      ["Email & automation", "Welcome flows, newsletters and abandoned-cart emails.", "From $450/mo"],
      ["Video & content", "Short-form video, photography and blog writing.", "From $800/mo"],
      ["PR & influencers", "Press outreach and creator partnerships.", "From $900/mo"],
      ["Analytics & reporting", "One dashboard and a plain-English monthly review.", "From $250/mo"] ] }
  ],
  packages: [
    { name: "Launch", price: "$1,990", per: "one-time", fit: "New businesses getting online for the first time.",
      features: ["Logo and brand guidelines", "5-page website", "SEO audit and setup", "Google Business Profile", "30 days of support"] },
    { name: "Grow", price: "$2,490", per: "per month", featured: true, fit: "Businesses ready for steady leads.",
      features: ["Everything in Launch, maintained", "Local and technical SEO", "Social media management", "Email automation", "Monthly report and call"] },
    { name: "Scale", price: "$4,990", per: "per month", fit: "Teams going after market share.",
      features: ["Everything in Grow", "Advanced SEO and link building", "Paid ads on 3 platforms", "Video and content production", "Dedicated strategist"] }
  ],
  steps: [
    ["Discover", "We learn your customers, competitors and goals."],
    ["Brand", "Logo, voice and visual system."],
    ["Build", "Website and tracking, live and tested."],
    ["Get found", "SEO from setup to advanced."],
    ["Promote", "Social, ads, email and PR."],
    ["Improve", "Monthly reporting and next steps."]
  ]
};
