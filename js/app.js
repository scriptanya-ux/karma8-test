document.addEventListener('DOMContentLoaded', function() {
    const container = document.querySelector('.data__list');
    const slides = document.querySelectorAll('.data__item');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const slideWidth = 120;

    let currentIndex = 0;
    const slideCount = slides.length;
    container.style.width = `${slideCount * slideWidth}px`;
    function updateCarousel() {
        container.style.transform = `translateX(-${currentIndex * slideWidth + 2}px)`;
    }

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % slideCount;
        updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + slideCount) % slideCount;
        updateCarousel();
    });
});