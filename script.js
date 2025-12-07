// ایجاد عناصر اصلی صفحه با جاوااسکریپت
document.body.style.fontFamily = "Tahoma, sans-serif";
document.body.style.margin = "0";
document.body.style.background = "#fdfdfd";
document.body.style.color = "#333";

// هدر
const header = document.createElement("header");
header.style.background = "#222";
header.style.color = "#fff";
header.style.padding = "20px";
header.style.textAlign = "center";
header.innerHTML = "<h1>فروشگاه عطر و ادکلن</h1>";
document.body.appendChild(header);

// بخش هیرو
const hero = document.createElement("section");
hero.style.padding = "40px";
hero.style.textAlign = "center";
hero.innerHTML = `
  <h2>عطرهای خاص برای شما</h2>
  <p>کیفیت عالی، قیمت مناسب، ارسال سریع</p>
  <button id="viewProducts" style="padding:10px 20px; background:#444; color:#fff; border:none; border-radius:5px; cursor:pointer;">
    مشاهده محصولات
  </button>
`;
document.body.appendChild(hero);

// بخش محصولات
const productsSection = document.createElement("section");
productsSection.style.padding = "40px";
productsSection.style.display = "none"; // اول مخفی باشه
productsSection.innerHTML = "<h2>محصولات</h2>";

const products = [
  { name: "عطر کلاسیک", desc: "رایحه‌ای ماندگار و خاص", price: "450,000 تومان" },
  { name: "ادکلن مدرن", desc: "مناسب برای استفاده روزانه", price: "380,000 تومان" },
  { name: "عطر لوکس", desc: "برای مناسبت‌های خاص", price: "720,000 تومان" }
];

const productList = document.createElement("div");
productList.style.display = "grid";
productList.style.gridTemplateColumns = "repeat(auto-fit, minmax(200px, 1fr))";
productList.style.gap = "20px";

products.forEach(p => {
  const card = document.createElement("div");
  card.style.border = "1px solid #ccc";
  card.style.borderRadius = "8px";
  card.style.padding = "20px";
  card.style.textAlign = "center";
  card.innerHTML = `
    <h3>${p.name}</h3>
    <p>${p.desc}</p>
    <strong>${p.price}</strong>
  `;
  productList.appendChild(card);
});

productsSection.appendChild(productList);
document.body.appendChild(productsSection);

// بخش تماس
const contact = document.createElement("section");
contact.style.padding = "40px";
contact.innerHTML = `
  <h2>تماس با ما</h2>
  <form id="contactForm" style="display:flex; flex-direction:column; gap:10px; max-width:400px;">
    <input type="text" placeholder="نام" required />
    <input type="email" placeholder="ایمیل" required />
    <textarea placeholder="پیام شما" required></textarea>
    <button type="submit" style="padding:10px; background:#444; color:#fff; border:none; border-radius:5px; cursor:pointer;">
      ارسال
    </button>
  </form>
  <p id="formStatus" style="color:green; margin-top:10px;"></p>
`;
document.body.appendChild(contact);

// فوتر
const footer = document.createElement("footer");
footer.style.background = "#222";
footer.style.color = "#fff";
footer.style.textAlign = "center";
footer.style.padding = "20px";
footer.innerHTML = "© 2025 فروشگاه عطر و ادکلن";
document.body.appendChild(footer);

// رفتار دکمه‌ها
document.getElementById("viewProducts").addEventListener("click", () => {
  productsSection.style.display = "block";
  window.scrollTo({ top: productsSection.offsetTop, behavior: "smooth" });
});

document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("formStatus").textContent = "پیام شما با موفقیت ارسال شد!";
  e.target.reset();
});