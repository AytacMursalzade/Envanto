class Productslide{
    constructor(icon,text){
        this.icon = icon;
        this.text = text;
    }

    showProduct(){
        return`
            <div class="slidePrdc">
                <a href="#" target="_blank">
                    <p><i class="${this.icon}"></i></p>
                    <p>${this.text}</p>
                </a>
            </div>
        `;
    }
}

const productSlides = [
    new Productslide("fa-solid fa-heart", "Sevilen ürün! 559,1B kişi favoriledi!"),
    new Productslide("fa-solid fa-cart-shopping", "9,9B kişinin sepetinde, tükenmeden al!"),
    new Productslide("fa-solid fa-eye","Popüler ürün! Son 24 saatte 5,3B kişi görüntüledi!"),
    new Productslide("fa-solid fa-plane","Acele et! Son 3 günde 500+ adet ürün satıldı!"),
];

document.getElementById("airplane").innerHTML = productSlides.map(slide => slide.showProduct()).join("");
const slides = document.querySelectorAll("#airplane .slidePrdc");
let currentSlide = 0;

function showInfo(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === index);
    });
}

showInfo(currentSlide);

setInterval(() => {     /*eger oz ozune firlansin isteyirsense qos*/
   currentSlide++;
   if (currentSlide >= slides.length) currentSlide = 0;
   showInfo(currentSlide);
}, 3000);

