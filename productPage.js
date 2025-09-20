document.addEventListener("DOMContentLoaded", () => {
class PageProduct{
    constructor(url){
        this.url = url;
    }
};


const pageProducts=[
    new PageProduct("./images/fairy1.png"),
    new PageProduct("./images/fairy2.png"),
    new PageProduct("./images/fairy3.png"),
    new PageProduct("./images/fairy4.png"),
    new PageProduct("./images/fairy5.png"),
    new PageProduct("./images/fairy6.png"),
];

let currentProduct = 0;

const imgSlide = document.getElementById("imgSlide");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function updateSlide(){
    imgSlide.src = pageProducts[currentProduct].url;
}

prevBtn.addEventListener("click", () =>{
    currentProduct--;
    if(currentProduct < 0){
        currentProduct = pageProducts.length -1;
    }
    updateSlide();
});

nextBtn.addEventListener("click" , () =>{
    currentProduct++;
    if(currentProduct >= pageProducts.length){
        currentProduct = 0;   
    }
    updateSlide();
}); 

updateSlide()
});

