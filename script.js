const WHATSAPP_NUMBER = "27839450899";
const brandMessage = "Hi Hair by Mmadi, I would like to place an order or ask about your wigs.";

const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const filterButtons = document.querySelectorAll("[data-filter]");
const products = document.querySelectorAll(".product-card");
const whatsappLinks = document.querySelectorAll("[data-whatsapp]");
const productOrderLinks = document.querySelectorAll("[data-product]");
const contactForm = document.querySelector("[data-contact-form]");

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 8);
}

window.addEventListener("scroll", updateHeader);
updateHeader();

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    products.forEach((product) => {
      product.hidden = filter !== "all" && product.dataset.status !== filter;
    });
  });
});

whatsappLinks.forEach((link) => {
  link.href = whatsappUrl(brandMessage);
});

productOrderLinks.forEach((link) => {
  const productName = link.dataset.product;
  link.href = whatsappUrl(`Hi Hair by Mmadi, I am interested in the ${productName}. Is it available?`);
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get("name") || "A customer";
  const interest = formData.get("interest") || "a wig";
  const message = formData.get("message") || "Please send me more details.";
  const text = `Hi Hair by Mmadi, my name is ${name}. I am interested in ${interest}. ${message}`;

  window.open(whatsappUrl(text), "_blank", "noopener");
});
