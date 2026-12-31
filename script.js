// ===== EDIT YOUR DETAILS HERE =====
const CONFIG = {
  whatsapp: "910000000000", // country code + number, digits only
  instagram: "https://instagram.com/your_webnexa_handle"
};
// Add your live link in "demo" and a screenshot file in "image".
const PROJECTS = [
  { name: "VK Traders Billing", type: "Billing and inventory web app", demo: "", image: "" },
  { name: "Vortex Gaming", type: "Gaming zone booking website", demo: "", image: "" },
  { name: "Food Rescue Connect", type: "College concept project (design thinking)", demo: "", image: "" }
];
// ==================================
const $ = s => document.querySelector(s);
const wa = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
$("#wa").href = wa("Hi WebNexa, I want a website.");
$("#ig").href = CONFIG.instagram;
$("#year").textContent = new Date().getFullYear();

$("#grid").innerHTML = PROJECTS.map(p => `
  <article class="card glass">
    <div class="shot" ${p.image ? `style="background-image:url('${p.image}')"` : ""}>${p.image ? "" : p.name}</div>
    <div class="body"><h3>${p.name}</h3><p>${p.type}</p>
    <a class="btn small" target="_blank" rel="noopener" href="${p.demo || wa("Hi WebNexa, can I see a demo of " + p.name + "?")}">${p.demo ? "Live demo" : "Request demo"}</a></div>
  </article>`).join("");

const menu = $("#menu"), nav = $("#nav");
const setMenu = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
menu.onclick = () => setMenu(!nav.classList.contains("open"));
nav.onclick = e => { if (e.target.closest("a")) setMenu(false); };
document.querySelectorAll("[data-service]").forEach(a => a.onclick = () => $("#form").service.value = a.dataset.service);

const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) nav.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("section").forEach(s => spy.observe(s));

$("#form").onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  window.open(wa(`Hi WebNexa!\nName: ${d.name}\nContact: ${d.reach}\nService: ${d.service}\nProject: ${d.message}`), "_blank");
  $("#status").textContent = "Opening WhatsApp. Press send there to complete your enquiry.";
};

// Animated network background
const c = $("#bg"), x = c.getContext("2d");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let dots = [];
function size() {
  c.width = innerWidth; c.height = innerHeight;
  dots = Array.from({ length: Math.min(70, innerWidth / 18 | 0) }, () =>
    ({ x: Math.random() * c.width, y: Math.random() * c.height, vx: Math.random() - .5, vy: Math.random() - .5 }));
}
function draw() {
  x.clearRect(0, 0, c.width, c.height);
  dots.forEach((a, i) => {
    a.x += a.vx * .4; a.y += a.vy * .4;
    if (a.x < 0 || a.x > c.width) a.vx *= -1;
    if (a.y < 0 || a.y > c.height) a.vy *= -1;
    x.fillStyle = "#2f7bff"; x.fillRect(a.x, a.y, 2, 2);
    dots.slice(i + 1).forEach(b => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 130) { x.strokeStyle = `rgba(30,110,255,${(1 - d / 130) * .35})`; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); }
    });
  });
  if (!still) requestAnimationFrame(draw);
}
addEventListener("resize", () => { size(); if (still) draw(); });
size(); draw();
