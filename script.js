// showMore cards BTN
const showMoreBtn = document.getElementById("show_more_btn");
const cards = document.querySelectorAll('#cards figure')

showMoreBtn.addEventListener("click", function () {
    cards.forEach(card => {
        if (card.hasAttribute('hidden')) {
            card.removeAttribute('hidden');
            showMoreBtn.classList.add('hide')
        }
    })
});



document.addEventListener('DOMContentLoaded', function () {
    const categorySections = document.querySelectorAll('.categorys');

    categorySections.forEach(section => {
        const nextButton = section.querySelector('.next');
        const prevButton = section.querySelector('.prev');
        const categoryContainer = section.querySelector('main');

        nextButton.addEventListener('click', () => {
            categoryContainer.scrollBy({
                left: 150,
                behavior: 'smooth'
            });
        });

        prevButton.addEventListener('click', () => {
            categoryContainer.scrollBy({
                left: -150,
                behavior: 'smooth'
            });
        });
    });
});







// slideshow
class CircularSlideshow {
    constructor() {
        this.slides = document.querySelectorAll('.slideshow figure');
        this.totalSlides = this.slides.length;
        this.currentIndex = 0;
        this.isAnimating = false;
        this.autoPlayInterval = null;
        this.progressInterval = null;
        this.autoPlayTime = 4000;
        this.animationDuration = 700;

        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.progressBar = document.getElementById('progressBar');
        this.indicator = document.getElementById('autoPlayIndicator');

        this.init();
    }

    init() {
        this.setupInitialPositions();
        this.setupEventListeners();
        this.startAutoPlay();
    }

    setupInitialPositions() {
        this.slides.forEach((slide, i) => {
            slide.className = i === 0 ? 'slide-current' :
                i === 1 ? 'slide-next' :
                    i === this.totalSlides - 1 ? 'slide-prev' : 'slide-hidden';
        });
    }

    setupEventListeners() {
        this.prevBtn.addEventListener('click', () => this.navigate('prev'));
        this.nextBtn.addEventListener('click', () => this.navigate('next'));

        document.addEventListener('keydown', e => {
            if (e.key === 'ArrowLeft') this.navigate('prev');
            if (e.key === 'ArrowRight') this.navigate('next');
        });

        const slideshow = document.querySelector('.slideshow');
        slideshow.addEventListener('mouseenter', () => this.pauseAutoPlay());
        slideshow.addEventListener('mouseleave', () => this.resumeAutoPlay());
    }

    navigate(direction) {
        if (this.isAnimating) return;

        this.isAnimating = true;
        this.toggleButtons(false);

        const nextIndex = direction === 'next' ?
            (this.currentIndex + 1) % this.totalSlides :
            (this.currentIndex - 1 + this.totalSlides) % this.totalSlides;

        this.animateSlides(direction, nextIndex);
        this.resetAutoPlay();
    }

    animateSlides(direction, nextIndex) {
        const currentSlide = this.slides[this.currentIndex];
        const nextSlide = this.slides[nextIndex];


        nextSlide.className = direction === 'next' ? 'slide-next' : 'slide-prev';

        setTimeout(() => {

            currentSlide.classList.add('slide-animate');
            nextSlide.classList.add('slide-animate');

            currentSlide.classList.add(direction === 'next' ? 'slide-exit-left' : 'slide-exit-right');
            nextSlide.className = 'slide-current slide-animate';


            setTimeout(() => this.finishAnimation(currentSlide, nextIndex, direction),
                this.animationDuration + 50);
        }, 10);
    }

    finishAnimation(currentSlide, nextIndex, direction) {

        this.slides.forEach(slide => {
            slide.classList.remove('slide-animate', 'slide-exit-left', 'slide-exit-right');
        });

        this.currentIndex = nextIndex;
        this.repositionSlides();
        this.isAnimating = false;
        this.toggleButtons(true);
    }

    repositionSlides() {
        this.slides.forEach((slide, i) => {
            if (i === this.currentIndex) {
                slide.className = 'slide-current';
            } else if (i === (this.currentIndex + 1) % this.totalSlides) {
                slide.className = 'slide-next';
            } else if (i === (this.currentIndex - 1 + this.totalSlides) % this.totalSlides) {
                slide.className = 'slide-prev';
            } else {
                slide.className = 'slide-hidden';
            }
        });
    }

    toggleButtons(enabled) {
        this.prevBtn.disabled = !enabled;
        this.nextBtn.disabled = !enabled;
    }

    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => this.navigate('next'), this.autoPlayTime);
        this.startProgressBar();
        this.updateIndicator('تغییر خودکار: 4 ثانیه', false);
    }

    pauseAutoPlay() {
        clearInterval(this.autoPlayInterval);
        clearInterval(this.progressInterval);
        this.updateIndicator('متوقف شده', true);
    }

    resumeAutoPlay() {
        if (!this.isAnimating && this.indicator.classList.contains('paused')) {
            this.resetAutoPlay();
        }
    }

    resetAutoPlay() {
        clearInterval(this.autoPlayInterval);
        clearInterval(this.progressInterval);
        this.progressBar.style.width = '0%';
        this.progressBar.setAttribute('aria-valuenow', '0');

        setTimeout(() => {
            if (!this.indicator.classList.contains('paused')) {
                this.startAutoPlay();
            }
        }, 100);
    }

    startProgressBar() {
        let progress = 0;
        const increment = 100 / (this.autoPlayTime / 100);

        this.progressInterval = setInterval(() => {
            progress += increment;
            this.progressBar.style.width = `${progress}%`;
            this.progressBar.setAttribute('aria-valuenow', Math.round(progress));

            if (progress >= 100) clearInterval(this.progressInterval);
        }, 100);
    }

    updateIndicator(text, paused) {
        this.indicator.textContent = text;
        this.indicator.classList.toggle('paused', paused);
    }
}

document.addEventListener('DOMContentLoaded', () => new CircularSlideshow());