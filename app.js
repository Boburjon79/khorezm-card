const orderForm = document.querySelector('#order-form');
const fileInput = document.querySelector('#design-image');
const fileLabel = document.querySelector('#file-label');
const imagePreview = document.querySelector('#image-preview');
const previewImage = document.querySelector('#preview-img');
const previewName = document.querySelector('#preview-name');
const statusMessage = document.querySelector('#form-status');
const removeImageButton = document.querySelector('#remove-image');
const problemForm = document.querySelector('#problem-form');
const maxImageBytes = 8 * 1024 * 1024;
let imageObjectUrl = '';

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const heroProductImage = document.querySelector('#hero-product-image');
const heroProductFrame = document.querySelector('.hero-product-frame');
const heroArt = document.querySelector('.hero-art-real');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (heroArt && heroProductFrame && !reduceMotion.matches && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let pointerFrame = 0;
  const resetProductLight = () => {
    heroProductFrame.style.setProperty('--shine-x', '50%');
    heroProductFrame.style.setProperty('--shine-y', '42%');
    heroProductFrame.style.setProperty('--parallax-x', '0px');
    heroProductFrame.style.setProperty('--parallax-y', '0px');
    heroProductFrame.style.setProperty('--frame-rotate', '0deg');
  };

  heroArt.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    if (pointerFrame) cancelAnimationFrame(pointerFrame);
    pointerFrame = requestAnimationFrame(() => {
      const bounds = heroProductFrame.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
      const y = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
      heroProductFrame.style.setProperty('--shine-x', `${50 + x * 36}%`);
      heroProductFrame.style.setProperty('--shine-y', `${42 + y * 36}%`);
      heroProductFrame.style.setProperty('--parallax-x', `${x * -5}px`);
      heroProductFrame.style.setProperty('--parallax-y', `${y * -5}px`);
      heroProductFrame.style.setProperty('--frame-rotate', `${x * -1.2}deg`);
      heroProductFrame.classList.add('is-interactive');
    });
  });
  heroArt.addEventListener('pointerleave', () => {
    if (pointerFrame) cancelAnimationFrame(pointerFrame);
    heroProductFrame.classList.remove('is-interactive');
    resetProductLight();
  });
}

const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
progressBar.setAttribute('aria-hidden', 'true');
document.body.append(progressBar);
let progressFrame = 0;
const updateScrollProgress = () => {
  if (progressFrame) return;
  progressFrame = requestAnimationFrame(() => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    progressBar.style.transform = `scaleX(${Math.max(0, Math.min(1, progress))})`;
    progressFrame = 0;
  });
};
window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

if (heroProductImage && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const heroSlides = [
    { src: 'assets/images/products/barcelona-gold.jpg', alt: 'Oltin rangli metall kartada Barcelona logotipi namunasi' },
    { src: 'assets/images/products/porsche-rose-neon.jpg', alt: 'Yorqin chiroqlar fonida Porsche dizaynli metall karta' },
    { src: 'assets/images/products/porsche-rose-blue.jpg', alt: 'Ko‘k va yashil chiroqlar fonida Porsche dizaynli metall karta' },
    { src: 'assets/images/products/porsche-rose-interior.jpg', alt: 'Ochiq rangli avtomobil salonida Porsche dizaynli metall karta' },
    { src: 'photo_2026-12-04_20-47-18.jpg', alt: 'O‘zbekiston milliy naqshli oltin rangli metall karta' },
    { src: 'photo_2026-12-04_20-47-24.jpg', alt: 'New York manzarali metall karta' },
    { src: 'photo_2026-12-04_20-47-29.jpg', alt: 'Dekorativ naqshli metall karta' },
    { src: 'photo_2026-12-04_20-47-32.jpg', alt: 'London manzarali metall karta' },
  ];
  let activeSlide = 0;

  heroSlides.forEach((slide) => { new Image().src = slide.src; });
  window.setInterval(() => {
    activeSlide = (activeSlide + 1) % heroSlides.length;
    const slide = heroSlides[activeSlide];
    heroProductImage.classList.add('is-swapping');
    window.setTimeout(() => {
      heroProductImage.src = slide.src;
      heroProductImage.alt = slide.alt;
      requestAnimationFrame(() => heroProductImage.classList.remove('is-swapping'));
    }, 500);
  }, 5000);
}
const revealTargets = document.querySelectorAll(
  '.hero-copy, .hero-art, .ticker, .about > .section-kicker, .about-grid > *, .about-detail, .about-safety, .gallery-heading, .gallery-item, .feature-card, .safety-note, .order-intro, .order-form, .faq > .section-kicker, .faq > h2, .faq-list, .problem-box, .site-footer',
);
revealTargets.forEach((element) => {
  element.classList.add('reveal');
  if (element.classList.contains('feature-card')) {
    const cardIndex = Array.from(element.parentElement.children).indexOf(element);
    element.style.setProperty('--reveal-delay', `${cardIndex * 90}ms`);
  }
  if (element.classList.contains('gallery-item')) {
    const imageIndex = Array.from(element.parentElement.children).indexOf(element);
    element.style.setProperty('--reveal-delay', `${imageIndex * 130}ms`);
  }
});

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });
  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add('is-visible'));
}

if (problemForm) {
  const problemMessage = document.querySelector('#problem-message');
  const problemStatus = document.querySelector('#problem-status');
  const problemFallback = document.querySelector('#problem-fallback');

  problemForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!problemForm.reportValidity()) return;

    const message = problemMessage.value.trim();
    if (!message) return;
    const details = [
      'Assalomu alaykum! Khorezm Card bo‘yicha yordam kerak.',
      '',
      `Muammo yoki savol: ${message}`,
    ].join('\n');
    const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent('https://t.me/QadamboyevBoburjon')}&text=${encodeURIComponent(details)}`;
    problemFallback.href = telegramUrl;
    const telegramWindow = window.open(telegramUrl, '_blank');

    if (!telegramWindow) {
      problemStatus.textContent = 'Telegram avtomatik ochilmadi. Quyidagi tugma orqali davom eting.';
      problemFallback.hidden = false;
      return;
    }

    telegramWindow.opener = null;
    problemStatus.textContent = 'Telegramda @QadamboyevBoburjon chatini tanlang, xabarni tekshirib yuboring.';
    problemFallback.hidden = true;
  });
}

if (orderForm) {
  function clearImagePreview() {
    if (imageObjectUrl) URL.revokeObjectURL(imageObjectUrl);
    imageObjectUrl = '';
    fileInput.value = '';
    imagePreview.hidden = true;
    previewImage.removeAttribute('src');
    previewName.textContent = '';
    fileLabel.textContent = 'Rasm tanlash uchun bosing';
  }

  fileInput.addEventListener('change', () => {
    statusMessage.textContent = '';
    const [file] = fileInput.files;
    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      clearImagePreview();
      statusMessage.textContent = 'Iltimos, JPG, PNG yoki WEBP formatidagi rasm tanlang.';
      return;
    }
    if (file.size > maxImageBytes) {
      clearImagePreview();
      statusMessage.textContent = 'Rasm hajmi 8 MB dan kichik bo‘lishi kerak.';
      return;
    }

    if (imageObjectUrl) URL.revokeObjectURL(imageObjectUrl);
    imageObjectUrl = URL.createObjectURL(file);
    previewImage.src = imageObjectUrl;
    previewName.textContent = file.name;
    fileLabel.textContent = 'Boshqa rasm tanlash';
    imagePreview.hidden = false;
  });

  removeImageButton.addEventListener('click', clearImagePreview);

  orderForm.addEventListener('submit', (event) => {
    event.preventDefault();
    statusMessage.textContent = '';
    if (!orderForm.reportValidity()) return;

    const formData = new FormData(orderForm);
    const details = [
      'Assalomu alaykum! Khorezm Card uchun buyurtma bermoqchiman.',
      '',
      `Ism-familiya: ${formData.get('name').trim()}`,
      `Telefon: ${formData.get('phone').trim()}`,
      `Karta ko‘rinishi: ${formData.get('finish')}`,
      `Kartadagi ism: ${formData.get('cardName').trim() || 'Ko‘rsatilmagan'}`,
      `Dizayn rasmi: ${fileInput.files.length ? 'Tanlangan — hozir chatga biriktiraman' : 'Hozircha yo‘q'}`,
      `Qo‘shimcha istak: ${formData.get('notes').trim() || 'Yo‘q'}`,
      '',
      'Iltimos, yakuniy narx va tayyor bo‘lish vaqtini ayting.',
    ];
    const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent('https://t.me/QadamboyevBoburjon')}&text=${encodeURIComponent(details.join('\n'))}`;
    const telegramWindow = window.open(telegramUrl, '_blank');
    if (!telegramWindow) {
      statusMessage.textContent = 'Telegram oynasi ochilmadi. Brauzeringizda yangi oynalarga ruxsat bering yoki Telegram havolasini oching: t.me/QadamboyevBoburjon.';
      return;
    }
    telegramWindow.opener = null;
    statusMessage.textContent = fileInput.files.length
      ? 'Telegramda @QadamboyevBoburjon chatini tanlang, xabarni yuboring va tanlagan rasmingizni ham alohida biriktiring.'
      : 'Telegramda @QadamboyevBoburjon chatini tanlang, xabarni tekshirib yuboring.';
  });

}
