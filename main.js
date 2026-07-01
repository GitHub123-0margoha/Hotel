const slides = [
    {
        title: "إدارة الغرف و الحجوزات",
        description: "تتيح لك ميزة إدارة الغرف إضافة وتخصيص الغرف بسهولة، مع تحديد الأسعار وفقًا لرغباتك.",
        image: "assets/section_third/rooms.png",
    },
    {
        title: "إدارة المصاريف",
        description: "تابع كل المصاريف والنفقات المتعلقة بالفندق بشكل دقيق مع إمكانية ربط الأموال المحولة.",
        image: "assets/section_third/expenses.png",
    },
    {
        title: "إدارة الفواتير والحجوزات",
        description: "يتيح واجهة خاصة كأرشيف لجميع الفواتير في السستم، بالإضافة إلى تحديد حالة الحجز ونوعه.",
        image: "assets/section_third/res-bills.png",
    },
    {
        title: "إدارة الحسابات",
        description: "يتيح كشف حساب لكل عميل وصندوق بالحركات التفصيلية، ومراجعة جميع الأرصدة النهائية.",
        image: "assets/section_third/accounts.png",
    },
    {
        title: "إدارة الموظفين",
        description: "إمكانية إضافة عدد غير محدد من المستخدمين وتحديد صلاحيتهم في العمل.",
        image: "assets/section_third/emps.png",
    },
    {
        title: "إدارة التقارير",
        description: "يتيح تقارير متكاملة لدخول وخروج النزلاء بالإضافة إلى تقارير شاملة لكل المصاريف.",
        image: "assets/section_third/report-in.png",
    },
    {
        title: "إدارة الإعدادات الشاملة",
        description: "يوفر إمكانية إضافة الأقسام المتاحة في الفندق، بالإضافة إلى الكاشير والمنتجات والحملات.",
        image: "assets/section_third/cashier.png",
    },
    {
        title: "شاشة المراقبة",
        description: "وجود شاشة مراقبة احترافية توضح حركات المستخدم داخل السستم وغير قابلة للحذف والتعديل.",
        image: "assets/section_third/monitor.png",
    },
];

// ===== المتغيرات =====
let currentIndex = 0;
const totalSlides = slides.length;

// ===== مسك العناصر =====
const slideCounter     = document.getElementById('slideCounter');
const slideTitle       = document.getElementById('slideTitle');
const slideDescription = document.getElementById('slideDescription');
const slideImage       = document.getElementById('slideImage');
const slideLink        = document.getElementById('slideLink');
const prevSlideButton  = document.getElementById('prevSlide');
const nextSlideButton  = document.getElementById('nextSlide');
const content          = document.querySelector('.slide-content');
const image            = document.querySelector('.slide-image');

// ===== mobile menu =====
const hambugrBtn = document.getElementById('hamburgerBtn');
const mobileMenue = document.getElementById('mobileMenu');
const closeBtn = document.getElementById('close-btn');
const navLinks = document.querySelectorAll('.nav-link');

function openMobileMenu() {
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeMobileMenu() {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
}
mobileMenu.addEventListener('click' , (event) => {
    if (event.target === mobileMenu) {
        closeMobileMenu();
    }
});
hambugrBtn.addEventListener('click', openMobileMenu);
closeBtn.addEventListener('click', closeMobileMenu);

navLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

// ===== Slider =====
function updateSlide(index, direction = 'next') {
    const exitTo    = direction === 'next' ? '-100%' : '100%';
    const enterFrom = direction === 'next' ? '100%'  : '-100%';

    content.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
    image.style.transition   = 'transform 0.3s ease, opacity 0.3s ease';
    content.style.transform  = `translateX(${exitTo})`;
    image.style.transform    = `translateX(${exitTo})`;
    content.style.opacity    = '0';
    image.style.opacity      = '0';

    setTimeout(() => {
        const slide = slides[index];

        slideCounter.innerHTML       = `<span>#</span> ${index + 1} من ${totalSlides}`;
        slideTitle.textContent       = slide.title;
        slideDescription.textContent = slide.description;
        slideImage.src               = slide.image;

        content.style.transition = 'none';
        image.style.transition   = 'none';
        content.style.transform  = `translateX(${enterFrom})`;
        image.style.transform    = `translateX(${enterFrom})`;

        content.offsetHeight;
        image.offsetHeight;

        content.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
        image.style.transition   = 'transform 0.3s ease, opacity 0.3s ease';
        content.style.transform  = 'translateX(0)';
        image.style.transform    = 'translateX(0)';
        content.style.opacity    = '1';
        image.style.opacity      = '1';
    }, 300);
}

// ===== Autoplay =====
let autoplay = setInterval(() => {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlide(currentIndex, 'next');
}, 6000);

function resetAutoplay() {
    clearInterval(autoplay);
    autoplay = setInterval(() => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateSlide(currentIndex, 'next');
    }, 6000);
}

// ===== Active Button =====
function setActiveButton(activeButton, inactiveButton) {
    activeButton.classList.add('active');
    inactiveButton.classList.remove('active');
}

// ===== Events =====
nextSlideButton.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlide(currentIndex, 'next');
    setActiveButton(nextSlideButton, prevSlideButton);
    resetAutoplay();
});

prevSlideButton.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlide(currentIndex, 'prev');
    setActiveButton(prevSlideButton, nextSlideButton);
    resetAutoplay();
});

const revealElements = document.querySelectorAll(
    'section#about .right, section#about .left, ' +
    'section#advantages .card, ' +
    'section#customer-reviews  .card-container, ' +
    'section.experience , section.experience , ' +
    'section#pricing, section#support' 
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }else {
            entry.target.classList.remove('revealed');
        }
    });
}, { threshold: 0.15 });

revealElements.forEach(el => observer.observe(el));

// ===== Init =====
updateSlide(0);