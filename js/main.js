/* Helping Fund - shared scripts: header, footer, activity cards, detail page, contact form. */

/* ---- Edit these placeholder details in ONE place ---- */
const SITE = {
  email: "purnabs29@gmail.com",
  phone: "+9779847947020",
  address: "Babai 4 Dang Nepal",
  social: [
    { name: "Facebook", url: "https://www.facebook.com:" },
    { name: "YouTube", url: "https://www.youtube.com" },
    { name: "Instagram", url: "https://www.instagram.com" },
    { name: "LinkedIn", url: "https://www.linkedin.com" }
  ]
};

const PAGES = [
  ["index.html", "Home"], ["about.html", "About Us"], ["activities.html", "Activities"],
  ["work.html", "Our Work"], ["organization.html", "Organization"],
  ["membership.html", "Membership"], ["contact.html", "Contact"]
];

function currentPage() {
  const p = location.pathname.split("/").pop();
  return p === "" ? "index.html" : (p === "activity.html" ? "activities.html" : p);
}

function buildHeader() {
  const here = currentPage();
  const links = PAGES.map(([url, label]) =>
    `<li><a href="${url}" class="${url === here ? "active" : ""}">${label}</a></li>`).join("");
  document.getElementById("site-header").innerHTML = `
    <div class="site-header"><div class="container header-inner">
      <a class="brand" href="index.html"><img src="images/logo.svg" alt=""><span>HELPING FUND</span></a>
      <button class="menu-btn" id="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>
      <nav class="nav" id="nav" aria-label="Main"><ul>${links}</ul></nav>
    </div></div>`;
  const btn = document.getElementById("menu-btn"), nav = document.getElementById("nav");
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
}

function buildFooter() {
  const quick = PAGES.map(([u, l]) => `<li><a href="${u}">${l}</a></li>`).join("");
  const social = SITE.social.map(s => `<li><a target=_blank href="${s.url}">${s.name}</a></li>`).join("");
  document.getElementById("site-footer").innerHTML = `
    <footer class="site-footer"><div class="container">
      <div class="footer-grid">
        <div><div class="footer-brand">HELPING FUND</div><p>&ldquo;Together We Can Make a Difference.&rdquo;</p></div>
        <div><h4>Quick Links</h4><ul>${quick}</ul></div>
        <div><h4>Contact Information</h4><ul>
          <li>${SITE.email}</li><li>${SITE.phone}</li><li>${SITE.address}</li></ul></div>
        <div><h4>Social Media</h4><ul>${social}</ul></div>
      </div>
      <div class="copyright">&copy; 2026 Helping Fund. All Rights Reserved.</div>
    </div></footer>`;
}

function activityCard(a) {
  return `<article class="news-card">
    <img src="${a.cover}" alt="${a.title}" loading="lazy">
    <div class="news-body">
      <div class="news-meta">${a.date} &nbsp;|&nbsp; ${a.location}</div>
      <h3>${a.title}</h3>
      <p>${a.summary}</p>
      <a class="btn outline" href="activity.html?id=${a.id}">Read More</a>
    </div></article>`;
}

function renderActivityList(targetId, limit) {
  const box = document.getElementById(targetId);
  if (!box || typeof ACTIVITIES === "undefined") return;
  const list = limit ? ACTIVITIES.slice(0, limit) : ACTIVITIES;
  box.innerHTML = list.map(activityCard).join("");
}

function renderActivityDetail() {
  const box = document.getElementById("activity-detail");
  if (!box) return;
  const id = new URLSearchParams(location.search).get("id");
  const a = ACTIVITIES.find(x => x.id === id);
  if (!a) {
    box.innerHTML = `<p>Activity not found. <a href="activities.html">Back to all activities</a></p>`;
    return;
  }
  document.title = a.title + " | Helping Fund";
  const paragraphs = a.description.map(p => `<p>${p}</p>`).join("");
  const results = a.results && a.results.length
    ? `<h2>Results and Achievements</h2><ul class="checks results">${a.results.map(r => `<li>${r}</li>`).join("")}</ul>` : "";
  const gallery = a.photos && a.photos.length
    ? `<h2>Photo Gallery</h2><div class="gallery">${a.photos.map(p =>
        `<button type="button" data-src="${p}" aria-label="Open photo"><img src="${p}" alt="Photo from ${a.title}" loading="lazy"></button>`).join("")}</div>` : "";
  const videos = a.videos && a.videos.length
    ? `<h2 style="margin-top:2.5rem">Videos</h2>${a.videos.map(v =>
        `<div class="video-wrap"><iframe src="https://www.youtube.com/embed/${v}" title="Video: ${a.title}" allowfullscreen loading="lazy"></iframe></div>`).join("")}` : "";
  box.innerHTML = `
    <p><a href="activities.html">&larr; All activities</a></p>
    <h1>${a.title}</h1>
    <div class="detail-meta"><span><strong>Date:</strong> ${a.date}</span><span><strong>Location:</strong> ${a.location}</span><span><strong>Category:</strong> ${a.category}</span></div>
    <img class="detail-cover" src="${a.cover}" alt="${a.title}">
    ${paragraphs}${results}
    <div style="margin-top:2.5rem">${gallery}</div>
    ${videos}`;
  setupLightbox();
}

function setupLightbox() {
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML = `<button type="button" aria-label="Close">&times;</button><img alt="">`;
  document.body.appendChild(lb);
  const img = lb.querySelector("img");
  document.querySelectorAll(".gallery button").forEach(b => b.addEventListener("click", () => {
    img.src = b.dataset.src; lb.classList.add("open");
  }));
  lb.addEventListener("click", () => lb.classList.remove("open"));
  document.addEventListener("keydown", e => { if (e.key === "Escape") lb.classList.remove("open"); });
}

/* Contact form: opens the visitor's email app with the message filled in.
   (A static site has no server, so this is the simplest option that works anywhere.) */
function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const subject = new URLSearchParams(location.search).get("subject");
  if (subject) form.elements["subject"].value = subject;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const f = form.elements;
    const body = `Name: ${f["name"].value}\nEmail: ${f["email"].value}\n\n${f["message"].value}`;
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(f["subject"].value)}&body=${encodeURIComponent(body)}`;
  });
}

function fillContactDetails() {
  document.querySelectorAll("[data-site]").forEach(el => { el.textContent = SITE[el.dataset.site]; });
  const soc = document.getElementById("social-links");
  if (soc) soc.innerHTML = SITE.social.map(s => `<a target=_blank href="${s.url}">${s.name}</a>`).join(" &nbsp;|&nbsp; ");
}

document.addEventListener("DOMContentLoaded", () => {
  buildHeader(); buildFooter();
  renderActivityList("featured-activities", 3);
  renderActivityList("activity-list");
  renderActivityDetail();
  setupContactForm();
  fillContactDetails();
});
