
  // Mobile menu toggle
        const navToggle = document.getElementById('navToggle');
        const mainNav = document.getElementById('mainNav');
        const siteHeader = document.getElementById('siteHeader');

        navToggle.addEventListener('click', function() {
            mainNav.classList.toggle('nav-open');
            navToggle.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navToggle.contains(event.target) && !mainNav.contains(event.target)) {
                mainNav.classList.remove('nav-open');
                navToggle.classList.remove('active');
            }
        });

        // Header scroll effect
        window.addEventListener('scroll', function() {
            if (window.scrollY > 36) {
                siteHeader.classList.add('scrolled');
            } else {
                siteHeader.classList.remove('scrolled');
            }
        });


document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.querySelector('.nav');
    var header = document.querySelector('.site-header');
    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            nav.classList.toggle('open');
        });
    }

    var lastY = 0;
    window.addEventListener('scroll', function () {
        var y = window.scrollY || window.pageYOffset;
        if (!header) return;
        if (y > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastY = y;
    });
});


 const agents = {
     nepal: [
    "Achham", "Arghakhachi", "Arghakhanchi", "Baglung", "Baitadi",
    "Bajhang", "Bajura", "Banke", "Bara", "Bardiya", "Bhaktapur",
    "Bhojpur", "Chitwan", "Dadeldhura", "Dailekh", "Dang", "Darchula",
    "Dhading", "Dhankuta", "Dhanusa", "Dolakha", "Dolpa", "Doti",
    "Gorkha", "Gulmi", "Humla", "Illam", "Jajarkot", "Jhapa", "Jumla",
    "Kailali", "Kalikot", "Kanchanpur", "Kapilvastu", "Kaski", "Kathmandu",
    "Kavrepalanchowk", "Khotang", "Lalitpur", "Lamjung", "Mahottari",
    "Makwanpur", "Manang", "Morang", "Mugu", "Mustang", "Myagdi",
    "Nawalparasi", "Nuwakot", "Okhaldhunga", "Pachthar", "Palpa", "Parbat",
    "Parsa", "Pyuthan", "Ramechhap", "Rasuwa", "Rautahat", "Rolpa", "Rukum",
    "Rupandehi", "Salyan", "Sankhuwasabha", "Saptari", "Sarlahi", "Sindhuli",
    "Sindhupalchowk", "Siraha", "Solukhumbu", "Sunsari", "Surkhet",
    "Syangja", "Tanahu", "Taplejung", "Terathum", "Udaypur"
  ],
    india: ["SBI Bank of India", "Sbi-indonepal"],
    bahrain: ["	Ez Remit Money Transfer - Manama, Bahrain", "	National Finance And Exchange Company Wll."],
    malaysia :[
  "Bentong",
  "Bukit Martajam",
  "Cemerlang",
  "City Square",
  "Ipoh",
  "Jalang Hang Kasturi  Hq",
  "Kajang",
  "Klang",
  "Komtar",
  "Medan Pasar",
  "Meru",
  "Muar",
  "Nilai",
  "Pangsapuri",
  "Pasir Gudang",
  "Pekan Nanas",
  "Prabhu Money Transfer Sdn. Bhd.",
  "Senai",
  "Serdang",
  "Seremban",
  "Shah Alam - Sri Muda",
  "Sungai Buloh",
  "Taman Taming Jaya"
],
    saudi: [
    "Al Amoudi Exchange Co.",
    "Al Zamil Exchange Co.",
    "Tahweel"
  ],
    uae: [
    "Al Ahalia Exchange Bureau",
    "Instant Cash Global Money Transfer"
  ],
    usa: [
    "Money Gram International",
    "Omnex Group Inc.",
    "Prabhu Group Inc.",
    "Trans Fast Remittance Llc."
  ]
  };

  const countrySelect = document.getElementById("country");
  const agentSelect = document.getElementById("agent");

  countrySelect.addEventListener("change", function () {
    const selectedCountry = this.value;
    agentSelect.innerHTML = "<option value=''>Select Agent</option>";

    if (agents[selectedCountry]) {
      agents[selectedCountry].forEach(agent => {
        const option = document.createElement("option");
        option.textContent = agent;
        option.value = agent.toLowerCase().replace(/\s+/g, "-");
        agentSelect.appendChild(option);
      });
    }
  });



const images = [
    'images/Prabhu_2071-1.jpg',   // move files into an "images" folder or adjust path
    'images/Prabhu_logo-1.jpg'
];

class TouchSwiper {
    constructor(container, images) {
        this.container = container;
        this.wrapper = container.querySelector('#swiperWrapper');
        this.images = images;
        this.currentIndex = 0;
        this.startX = 0;
        this.currentX = 0;
        this.isDragging = false;
        this.startTranslate = 0;

        this.init();
        this.setupEventListeners();
    }

    init() {
        // Create initial slides with clones for infinite loop
        const lastImg = this.images[this.images.length - 1];
        const firstImg = this.images[0];

        // Add last image clone at the beginning
        this.wrapper.innerHTML = `<div class="swiper-slide"><img src="${lastImg}" alt="Slide"></div>`;

        // Add all images
        this.images.forEach(img => {
            this.wrapper.innerHTML += `<div class="swiper-slide"><img src="${img}" alt="Slide"></div>`;
        });

        // Add first image clone at the end
        this.wrapper.innerHTML += `<div class="swiper-slide"><img src="${firstImg}" alt="Slide"></div>`;

        // Start at first real slide (index 1, after the clone)
        this.currentIndex = 1;
        this.updatePosition(false);
    }

    setupEventListeners() {
        // Touch events
        this.wrapper.addEventListener('touchstart', this.handleTouchStart.bind(this));
        this.wrapper.addEventListener('touchmove', this.handleTouchMove.bind(this));
        this.wrapper.addEventListener('touchend', this.handleTouchEnd.bind(this));

        // Mouse events
        this.wrapper.addEventListener('mousedown', this.handleTouchStart.bind(this));
        this.wrapper.addEventListener('mousemove', this.handleTouchMove.bind(this));
        this.wrapper.addEventListener('mouseup', this.handleTouchEnd.bind(this));
        this.wrapper.addEventListener('mouseleave', this.handleTouchEnd.bind(this));

        // Prevent default drag
        this.wrapper.addEventListener('dragstart', e => e.preventDefault());
    }

    handleTouchStart(e) {
        this.isDragging = true;
        this.startX = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
        this.startTranslate = -this.currentIndex * 100;
        this.wrapper.style.transition = 'none';
    }

    handleTouchMove(e) {
        if (!this.isDragging) return;

        this.currentX = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
        const diff = this.currentX - this.startX;
        const percentage = (diff / this.container.offsetWidth) * 100;

        this.wrapper.style.transform = `translateX(${this.startTranslate + percentage}%)`;
    }

    handleTouchEnd() {
        if (!this.isDragging) return;

        this.isDragging = false;
        const diff = this.currentX - this.startX;
        const threshold = this.container.offsetWidth * 0.2;

        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                this.prev();
            } else {
                this.next();
            }
        } else {
            this.updatePosition(true);
        }
    }

    next() {
        this.currentIndex++;
        this.updatePosition(true);
        this.checkLoop();
    }

    prev() {
        this.currentIndex--;
        this.updatePosition(true);
        this.checkLoop();
    }

    updatePosition(animate = true) {
        this.wrapper.style.transition = animate ? 'transform 0.3s ease-out' : 'none';
        this.wrapper.style.transform = `translateX(-${this.currentIndex * 100}%)`;
    }

    checkLoop() {
        setTimeout(() => {
            const totalSlides = this.images.length + 2;

            if (this.currentIndex === 0) {
                this.currentIndex = this.images.length;
                this.updatePosition(false);
            } else if (this.currentIndex === totalSlides - 1) {
                this.currentIndex = 1;
                this.updatePosition(false);
            }
        }, 300);
    }

    goToSlide(index) {
        this.currentIndex = index;
        this.updatePosition(true);
    }
}

// Initialize swiper
const swiperContainer = document.getElementById('swiper');
new TouchSwiper(swiperContainer, images);




// Partner logos - replace with your actual logo URLs
const partners = [
    'images/p1.png',
    'images/p2.png',
    'images/p3.png',

    'images/p4.png',
    'images/p5.png',
    'images/p6.png',
    'images/p7.png',
    'images/p8.png'
];

class PartnersSwiper {
    constructor(wrapper, slider, partners) {
        this.wrapper = wrapper;
        this.slider = slider;
        this.partners = partners;
        this.isDragging = false;
        this.startX = 0;
        this.currentX = 0;
        this.currentTranslate = 0;
        this.prevTranslate = 0;
        this.animationID = null;
        this.currentIndex = 0;

        this.init();
        this.setupEvents();
        this.startAutoScroll();
    }

    init() {
        // Triple the partners for seamless infinite loop
        const allPartners = [...this.partners, ...this.partners, ...this.partners];

        allPartners.forEach(partner => {
            const slide = document.createElement('div');
            slide.className = 'partner-slide';
            slide.innerHTML = `<img src="${partner}" alt="Partner Logo" class="partner-logo" draggable="false">`;
            this.slider.appendChild(slide);
        });

        // Calculate initial position to start at middle set
        const slideWidth = this.getSlideWidth();
        this.currentTranslate = -(this.partners.length * slideWidth);
        this.prevTranslate = this.currentTranslate;
        this.setSliderPosition();
    }

    getSlideWidth() {
        const slide = this.slider.querySelector('.partner-slide');
        return slide ? slide.offsetWidth : 200;
    }

    setupEvents() {
        // Mouse events
        this.wrapper.addEventListener('mousedown', this.touchStart.bind(this));
        this.wrapper.addEventListener('mousemove', this.touchMove.bind(this));
        this.wrapper.addEventListener('mouseup', this.touchEnd.bind(this));
        this.wrapper.addEventListener('mouseleave', this.touchEnd.bind(this));

        // Touch events
        this.wrapper.addEventListener('touchstart', this.touchStart.bind(this));
        this.wrapper.addEventListener('touchmove', this.touchMove.bind(this));
        this.wrapper.addEventListener('touchend', this.touchEnd.bind(this));

        // Prevent context menu on long press
        this.wrapper.addEventListener('contextmenu', e => e.preventDefault());

        // Window resize
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }

    touchStart(e) {
        this.isDragging = true;
        this.startX = this.getPositionX(e);
        this.animationID = requestAnimationFrame(this.animation.bind(this));
        this.slider.style.transition = 'none';
        this.stopAutoScroll();
    }

    touchMove(e) {
        if (!this.isDragging) return;
        const currentPosition = this.getPositionX(e);
        this.currentTranslate = this.prevTranslate + currentPosition - this.startX;
    }

    touchEnd() {
        if (!this.isDragging) return;

        this.isDragging = false;
        cancelAnimationFrame(this.animationID);

        this.prevTranslate = this.currentTranslate;
        this.slider.style.transition = 'transform 0.3s ease-out';
        this.checkBoundaries();

        // Restart auto-scroll after 2 seconds
        setTimeout(() => {
            this.startAutoScroll();
        }, 2000);
    }

    getPositionX(e) {
        return e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
    }

    animation() {
        this.setSliderPosition();
        if (this.isDragging) {
            requestAnimationFrame(this.animation.bind(this));
        }
    }

    setSliderPosition() {
        this.slider.style.transform = `translateX(${this.currentTranslate}px)`;
    }

    checkBoundaries() {
        const slideWidth = this.getSlideWidth();
        const totalWidth = this.partners.length * slideWidth;

        // If scrolled too far right (past first set)
        if (this.currentTranslate > -slideWidth) {
            this.currentTranslate = -(totalWidth + this.currentTranslate + slideWidth);
            this.prevTranslate = this.currentTranslate;
            setTimeout(() => {
                this.slider.style.transition = 'none';
                this.setSliderPosition();
            }, 300);
        }

        // If scrolled too far left (past last set)
        if (this.currentTranslate < -(totalWidth * 2)) {
            this.currentTranslate = -(totalWidth + Math.abs(this.currentTranslate) % totalWidth);
            this.prevTranslate = this.currentTranslate;
            setTimeout(() => {
                this.slider.style.transition = 'none';
                this.setSliderPosition();
            }, 300);
        }
    }

    startAutoScroll() {
        this.stopAutoScroll();
        this.autoScrollInterval = setInterval(() => {
            this.autoScroll();
        }, 30);
    }

    stopAutoScroll() {
        if (this.autoScrollInterval) {
            clearInterval(this.autoScrollInterval);
        }
    }

    autoScroll() {
        const speed = 0.5; // Pixels per frame
        this.currentTranslate -= speed;
        this.prevTranslate = this.currentTranslate;
        this.setSliderPosition();
        this.checkBoundaries();
    }

    handleResize() {
        const slideWidth = this.getSlideWidth();
        const position = Math.round(this.currentTranslate / slideWidth);
        this.currentTranslate = position * slideWidth;
        this.prevTranslate = this.currentTranslate;
        this.setSliderPosition();
    }
}

// Initialize partners swiper
const sliderWrapper = document.getElementById('sliderWrapper');
const partnersSlider = document.getElementById('partnersSlider');
new PartnersSwiper(sliderWrapper, partnersSlider, partners);
