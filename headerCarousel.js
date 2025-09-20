const sliderImages = document.querySelectorAll(".slide1");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
let currentIndex = 0;


function showSlide(index) {
  sliderImages.forEach((img) => img.classList.remove("active"));
  sliderImages[index].classList.add("active");
}
showSlide(currentIndex);

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + sliderImages.length) % sliderImages.length;
  showSlide(currentIndex);
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % sliderImages.length;
  showSlide(currentIndex);
});

setInterval(() => {     /*eger oz ozune firlansin isteyirsense qos*/
   current++;
   if (current >= slides.length) current = 0;
   showSlide(current);
}, 3000);