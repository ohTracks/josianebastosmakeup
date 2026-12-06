const slides = document.querySelector(".slides");
const leftBtn = document.querySelector(".left");
const rightBtn = document.querySelector(".right");
const imgs = document.querySelectorAll(".slides img");

const updateCarrossel = () => {
    slides.style.transform = `translateX(-${index*100}%)`;
};

let index = 0;
updateCarrossel();

leftBtn.addEventListener('click', () => {
    index--;
    if (index < 0) index = imgs.length -1;

    updateCarrossel();
    console.log(index);
});

rightBtn.addEventListener('click', () => {
    index++;
    if (index > 2) index = 0;

    updateCarrossel();
    console.log(index);
});
