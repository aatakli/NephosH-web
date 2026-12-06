/* ====== AYARLAR: buraya kendi bilgilerini yaz ====== */
const CONFIG = {
  bookingUrl: "",            // Harici rezervasyon linki. Örn: https://ornek.com/rezervasyon
  phone: "+90 000 000 00 00",
  email: "info@nephoshotel.com",
  address: "Adres bilgisi eklenecek"
};

/* header: kaydırınca koyulaşsın */
const header = document.querySelector("header");
const onScroll = () => header.classList.toggle("solid", window.scrollY > 40 || header.dataset.solid === "1");
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* mobil menü */
const burger = document.querySelector(".burger");
const menu = document.querySelector(".menu");
if (burger) {
  burger.addEventListener("click", () => menu.classList.toggle("open"));
  menu.addEventListener("click", e => { if (e.target.tagName === "A") menu.classList.remove("open"); });
}

/* scroll ile beliren bölümler */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll(".rv").forEach(el => io.observe(el));

/* iletişim bilgileri ve rezervasyon linkleri */
document.querySelectorAll("[data-booking]").forEach(a => {
  if (CONFIG.bookingUrl) { a.href = CONFIG.bookingUrl; a.target = "_blank"; a.rel = "noopener"; }
});
document.querySelectorAll("[data-phone]").forEach(el => el.textContent = CONFIG.phone);
document.querySelectorAll("[data-email]").forEach(el => el.textContent = CONFIG.email);
document.querySelectorAll("[data-address]").forEach(el => el.textContent = CONFIG.address);
document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

/* rezervasyon formu: tarihleri harici linke parametre olarak taşır */
const form = document.getElementById("bookForm");
if (form) {
  const today = new Date().toISOString().slice(0, 10);
  form.checkin.min = today;
  form.checkin.addEventListener("change", () => { form.checkout.min = form.checkin.value; });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const msg = document.getElementById("bookMsg");
    if (!CONFIG.bookingUrl) { msg.textContent = "Rezervasyon bağlantısı henüz tanımlanmadı (js/main.js > CONFIG.bookingUrl)."; return; }
    const u = new URL(CONFIG.bookingUrl);
    u.searchParams.set("checkin", form.checkin.value);
    u.searchParams.set("checkout", form.checkout.value);
    u.searchParams.set("guests", form.guests.value);
    window.open(u.toString(), "_blank", "noopener");
  });
}
