document.addEventListener('DOMContentLoaded', () => {

    // --- 1. LANGUAGE SWITCHER (WITH MEMORY) ---
    const langToggleBtn = document.getElementById('lang-toggle');
    const body = document.body;
    const setLanguage = (lang) => {
        body.classList.toggle('lang-hi', lang === 'hi');
        localStorage.setItem('preferredLang', lang);
    };
    const savedLang = localStorage.getItem('preferredLang') || 'en';
    setLanguage(savedLang);
    langToggleBtn.addEventListener('click', () => {
        const newLang = body.classList.contains('lang-hi') ? 'en' : 'hi';
        setLanguage(newLang);
    });

    // --- 2. VIEW MANAGEMENT ---
    const appContainer = document.getElementById('app-container');
    const exploreButtons = document.querySelectorAll('.btn-explore');
    const backButtons = document.querySelectorAll('.btn-back');
    const setView = (viewName) => {
        appContainer.className = 'container';
        appContainer.classList.add(`view-${viewName}`);
        window.scrollTo(0, 0);
    };
    exploreButtons.forEach(button => button.addEventListener('click', () => setView(button.dataset.view)));
    backButtons.forEach(button => button.addEventListener('click', () => setView('overview')));

    // --- 3. ACCORDION (Only one open at a time) ---
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const currentlyActive = document.querySelector('.accordion-header.active');
            if (currentlyActive && currentlyActive !== this) {
                currentlyActive.classList.remove('active');
                currentlyActive.setAttribute('aria-expanded', 'false');
                currentlyActive.nextElementSibling.style.maxHeight = null;
            }
            this.classList.toggle('active');
            const content = this.nextElementSibling;
            if (this.classList.contains('active')) {
                this.setAttribute('aria-expanded', 'true');
                content.style.maxHeight = content.scrollHeight + 'px';
            } else {
                this.setAttribute('aria-expanded', 'false');
                content.style.maxHeight = null;
            }
        });
    });

    // --- 4. HOMEPAGE SLIDER ---
    const homeSlider = document.querySelector('#home-slider-container .slider');
    if (homeSlider) {
        const slides = homeSlider.querySelectorAll('.slide');
        const prevBtn = homeSlider.parentElement.querySelector('.prev-btn');
        const nextBtn = homeSlider.parentElement.querySelector('.next-btn');
        let currentIndex = 0;
        const totalSlides = slides.length;

        function goToSlide(index) {
            currentIndex = (index + totalSlides) % totalSlides;
            homeSlider.style.transform = `translateX(-${currentIndex * 100}%)`;
        }

        nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));
        prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));

        setInterval(() => {
            goToSlide(currentIndex + 1);
        }, 6000);
    }

    // --- 5. STICKY NAV "SCROLLSPY" ---
    const detailSections = document.querySelectorAll('.detail-content .card[id]');
    if (detailSections.length > 0) {
        const quickNavLinks = document.querySelectorAll('.quick-nav a');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    quickNavLinks.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                    });
                }
            });
        }, { rootMargin: "-40% 0px -60% 0px" });
        detailSections.forEach(section => observer.observe(section));
    }

    // --- AJAX FEEDBACK FORM SUBMISSION ---
    const feedbackForm = document.getElementById('feedbackForm');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', event => {
            event.preventDefault(); // This stops the form from redirecting

            // Your unique Google Form URL
            const googleFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSfYuRRz83HcgsMU2ULnop53zKecsd9VthR-GnrAAo4hmLVx9w/formResponse';
            
            const formData = new FormData(feedbackForm);

            // This sends the data in the background
            fetch(googleFormUrl, {
                method: 'POST',
                body: formData,
                mode: 'no-cors' // Required for Google Forms
            })
            .then(() => {
                const formMessage = document.getElementById('form-message');
                const successText = document.body.classList.contains('lang-hi') 
                    ? 'प्रतिक्रिया भेजने के लिए धन्यवाद!' 
                    : 'Thank you for your feedback!';
                
                formMessage.textContent = successText;
                formMessage.style.color = 'green';
                feedbackForm.reset();

                setTimeout(() => { formMessage.textContent = ''; }, 5000);
            })
            .catch(error => console.error('Error!', error.message));
        });
    }
});

