const orderForm = document.querySelector('#order-form');
const fileInput = document.querySelector('#design-image');
const fileLabel = document.querySelector('#file-label');
const imagePreview = document.querySelector('#image-preview');
const previewImage = document.querySelector('#preview-img');
const previewName = document.querySelector('#preview-name');
const statusMessage = document.querySelector('#form-status');
const removeImageButton = document.querySelector('#remove-image');
const maxImageBytes = 8 * 1024 * 1024;
let imageObjectUrl = '';

document.querySelector('#year').textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll(
  '.hero-copy, .hero-art, .ticker, .about > .section-kicker, .about-grid > *, .gallery-heading, .gallery-item, .feature-card, .safety-note, .order-intro, .order-form, .faq > .section-kicker, .faq > h2, .faq-list, .site-footer',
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
  const whatsappUrl = `https://wa.me/998996084025?text=${encodeURIComponent(details.join('\n'))}`;
  const whatsappWindow = window.open(whatsappUrl, '_blank');
  if (!whatsappWindow) {
    statusMessage.textContent = 'WhatsApp oynasi ochilmadi. Brauzeringizda yangi oynalarga ruxsat bering yoki telefon raqamiga qo‘ng‘iroq qiling.';
    return;
  }
  whatsappWindow.opener = null;
  statusMessage.textContent = fileInput.files.length
    ? 'Buyurtma matni tayyor. WhatsApp chatida tanlagan rasmingizni ham alohida yuboring.'
    : 'Buyurtma matni WhatsApp’da tayyor. Yuborishdan oldin ma’lumotlarni tekshiring.';
});
