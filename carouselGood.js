class Product {
  constructor(images, title, context, scoring, price,url) {
    this.images = images;
    this.title = title;
    this.context = context;
    this.scoring = scoring;
    this.price = price;
    this.url = url;
  }

  showInfo() {
    return `
        
        <div class="productDiv">
              <a href="${this.url}" target="_blank">
                <div>
                  <img class="iMage" src="${this.images}" alt="product" />
                </div>
                <div>
                  <h3>${this.title}</h3>
                  <p>${this.context}</p>
                  <p>⭐ ${this.scoring}</p>
                  <p>${this.price}</p>
                </div>
              </a>
        </div>
      
    `;
  }
}

const products = [
  new Product("./images/product.webp", "Mango", "Product 1", 4.8, "7.51 USD","./page.html"),
  new Product("./images/anticara.webp", "Adidas", "Product 2", 5, "25 USD","#"),
  new Product("./images/babe.jpg", "Stradivarius", "Product 3", 8, "50 USD","#"),
  new Product("./images/bioderma.jpg", "Stradivarius", "Product 5", 8, "50 USD","#"),
  new Product("./images/caldalie.jpg", "Stradivarius", "Product 3", 8, "50 USD","#"),
  new Product("./images/make5.jpg", "Stradivarius", "Product 3", 8, "50 USD","#"),
  new Product("./images/cream1.jpg", "Stradivarius", "Product 3", 8, "50 USD","#"),
  new Product("./images/bioderma.jpg", "Stradivarius", "Product 3", 8, "50 USD","#"),
  new Product("./images/babe.jpg", "Stradivarius", "Product 3", 8, "50 USD","#"),
  new Product("./images/cerum.jpg", "Stradivarius", "Product 7", 8, "50 USD","#"),
  new Product("./images/dermatology.jpg", "Stradivarius", "Product 3", 8, "50 USD","#"),
  new Product("./images/dermokil.jpeg", "Stradivarius", "Product 32", 8, "50 USD","#"),
  new Product("./images/cerave.jpg", "Stradivarius", "Product 3", 8, "50 USD","#"),
  new Product("./images/faceCream.jpg", "Stradivarius", "Product 3", 8, "50 USD","#"),
  new Product("./images/make6.jpg", "Stradivarius", "Product 3", 8, "50 USD","#"),
  new Product("./images/cerave.jpg", "Stradivarius", "Product 3", 8, "50 USD","#"),
  new Product("./images/cream1.jpg", "Stradivarius", "Product 3", 8, "50 USD","#"),
  new Product("./images/bioderma.jpg", "Stradivarius", "Product 3", 8, "50 USD","#"),
  new Product("./images/faceCream.jpg", "Stradivarius", "Product 3", 8, "50 USD","#"),
  new Product("./images/bioderma.jpg", "Stradivarius", "Product 3", 8, "50 USD","#"),
  new Product("./images/dermokil.jpeg", "Stradivarius", "Product 3", 8, "50 USD","#"),
  new Product("./images/caldalie.jpg", "Stradivarius", "Product 3", 8, "50 USD","#"),
  new Product("./images/cerave.jpg", "Stradivarius", "Product 3", 8, "50 USD","#"),
  new Product("./images/cerum.jpg", "Stradivarius", "Product 3", 8, "50 USD","#"),
];

// document.addEventListener("DOMContentLoaded", () => {
//   const prBtn = document.getElementById("prBtn");
//   const nxBtn = document.getElementById("nxBtn");
//   console.log(prBtn, nxBtn); 
 
// });

const productsPrSlide = 7;
let slidesHTML = "";

for (let i = 0; i < products.length; i += productsPrSlide) {
  const group = products.slice(i, i + productsPrSlide);
  if (group.length === 0) continue;
  const groupHTML = group.map((product) => product.showInfo()).join("");
  const isFirst = i === 0 ? "active" : "";
  slidesHTML += `<div class="slide ${isFirst}">${groupHTML}</div>`;
}


document.getElementById("productList").innerHTML = slidesHTML;
const slides = document.querySelectorAll(".slide");
let currentCarousel = 0;

function showInfo(index) {
  slides.forEach(s => s.classList.remove("active"));
  slides[index].classList.add("active");
}
nxBtn.addEventListener("click", () => {
  currentCarousel++;
  if (currentCarousel >= slides.length) {
    currentCarousel = 0;
  }
  showInfo(currentCarousel);
});
prBtn.addEventListener("click", () => {
  currentCarousel--;
  if (currentCarousel < 0) {
    currentCarousel = slides.length - 1;
  }
  showInfo(currentCarousel);
});

// setInterval(() => {     /*eger oz ozune firlansin isteyirsense qos*/
//   currentCarousel++;
//   if (currentCarousel >= slides.length) currentCarousel = 0;
//   showInfo(currentCarousel);
// }, 3000);