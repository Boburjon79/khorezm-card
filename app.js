document.documentElement.classList.add('js');

const finishNames = {
  black: 'Black Titanium',
  gold: 'Gold Edition',
  silver: 'Silver Edition',
  carbon: 'Carbon Edition',
};

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

const menuToggle = document.querySelector('.menu-toggle');
const mainNavigation = document.querySelector('#main-navigation');
if (menuToggle && mainNavigation) {
  const closeMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Menyuni ochish');
    mainNavigation.classList.remove('is-open');
  };
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Menyuni yopish' : 'Menyuni ochish');
    mainNavigation.classList.toggle('is-open', isOpen);
  });
  mainNavigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets = document.querySelectorAll('[data-reveal]');
if (reducedMotion || !('IntersectionObserver' in window)) {
  revealTargets.forEach((element) => element.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -28px 0px' });
  revealTargets.forEach((element) => revealObserver.observe(element));
}

const finishButtons = document.querySelectorAll('[data-finish-select]');
const activeFinishName = document.querySelector('#active-finish-name');
let selectedFinish = 'black';
const stageLoading = document.querySelector('#stage-loading');
if (stageLoading) {
  window.setTimeout(() => {
    const stage = document.querySelector('#card-stage');
    if (stage && !stage.classList.contains('is-ready')) {
      stageLoading.textContent = '3D ko‘rinish yuklanmadi. Haqiqiy namuna surati ko‘rsatilmoqda.';
    }
  }, 12000);
}

function selectFinish(finish) {
  if (!finishNames[finish]) return;
  selectedFinish = finish;
  if (activeFinishName) activeFinishName.textContent = finishNames[finish];
  finishButtons.forEach((button) => {
    const isSelected = button.dataset.finishSelect === finish;
    button.setAttribute('aria-pressed', String(isSelected));
  });
  const cardStage = document.querySelector('#card-stage');
  if (cardStage) cardStage.dataset.finish = finish;
  document.querySelectorAll('[data-order-link]').forEach((link) => {
    link.href = 'buyurtma.html?design=' + encodeURIComponent(finish);
  });
  window.dispatchEvent(new CustomEvent('khorezm:finishchange', { detail: { finish } }));
}

finishButtons.forEach((button) => {
  button.addEventListener('click', () => selectFinish(button.dataset.finishSelect));
});
const params = new URLSearchParams(window.location.search);
if (params.has('design') && finishNames[params.get('design')]) {
  selectedFinish = params.get('design');
}

const orderForm = document.querySelector('#order-form');
if (orderForm) {
  const fileInput = document.querySelector('#design-image');
  const fileLabel = document.querySelector('#file-label');
  const imagePreview = document.querySelector('#image-preview');
  const previewImage = document.querySelector('#preview-img');
  const previewName = document.querySelector('#preview-name');
  const removeImageButton = document.querySelector('#remove-image');
  const statusMessage = document.querySelector('#form-status');
  const fallbackLink = document.querySelector('#form-submit-fallback');
  const finishSelect = document.querySelector('#selected-design');
  const maxImageBytes = 8 * 1024 * 1024;
  let imageObjectUrl = '';

  if (finishSelect && finishNames[selectedFinish]) finishSelect.value = selectedFinish;

  function clearImagePreview() {
    if (imageObjectUrl) URL.revokeObjectURL(imageObjectUrl);
    imageObjectUrl = '';
    fileInput.value = '';
    imagePreview.hidden = true;
    previewImage.removeAttribute('src');
    previewName.textContent = '';
    fileLabel.textContent = 'Dizayn rasmini tanlash';
  }

  fileInput.addEventListener('change', () => {
    statusMessage.textContent = '';
    const [file] = fileInput.files;
    if (!file) return;
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      clearImagePreview();
      statusMessage.textContent = 'JPG, PNG yoki WEBP formatidagi rasm tanlang.';
      return;
    }
    if (file.size > maxImageBytes) {
      clearImagePreview();
      statusMessage.textContent = 'Rasm hajmi 8 MB dan oshmasligi kerak.';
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
    fallbackLink.hidden = true;
    if (!orderForm.reportValidity()) return;

    const formData = new FormData(orderForm);
    const designKey = formData.get('finish');
    const designName = finishNames[designKey] || (designKey === 'custom' ? 'O‘zimning dizaynim' : designKey);
    const details = [
      'Assalomu alaykum! Khorezm Card bo‘yicha buyurtma bermoqchiman.',
      '',
      'Ism: ' + formData.get('name').trim(),
      'Telefon: ' + formData.get('phone').trim(),
      'Tanlangan namuna: ' + designName,
      'Dizayn istagi: ' + (formData.get('preference').trim() || 'Kelishib olamiz'),
      'Qo‘shimcha izoh: ' + (formData.get('notes').trim() || 'Yo‘q'),
      'Namuna rasmi: ' + (fileInput.files.length ? 'Tanlangan; chatga o‘zim biriktiraman' : 'Yuborilmagan'),
      '',
      'Iltimos, yakuniy narx va muddatni tasdiqlang.',
    ];
    const whatsappUrl = 'https://wa.me/998996084025?text=' + encodeURIComponent(details.join('\n'));
    fallbackLink.href = whatsappUrl;
    const whatsappWindow = window.open(whatsappUrl, '_blank');
    if (!whatsappWindow) {
      statusMessage.textContent = 'WhatsApp yangi oynada ochilmadi. Quyidagi havolani bosing.';
      fallbackLink.hidden = false;
      return;
    }
    whatsappWindow.opener = null;
    statusMessage.textContent = fileInput.files.length
      ? 'WhatsApp’da xabar tayyor. Tekshirib yuboring va tanlagan rasmingizni chatga alohida biriktiring.'
      : 'WhatsApp’da xabar tayyor. Tafsilotlarni tekshirib, o‘zingiz yuboring.';
  });
}

const problemForm = document.querySelector('#problem-form');
if (problemForm) {
  const problemMessage = document.querySelector('#problem-message');
  const problemStatus = document.querySelector('#problem-status');
  const problemFallback = document.querySelector('#problem-fallback');
  problemForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!problemForm.reportValidity()) return;
    const url = 'https://wa.me/998996084025?text=' + encodeURIComponent(
      'Assalomu alaykum! Khorezm Card bo‘yicha savolim bor.\n\n' + problemMessage.value.trim(),
    );
    problemFallback.href = url;
    const whatsappWindow = window.open(url, '_blank');
    if (!whatsappWindow) {
      problemStatus.textContent = 'WhatsApp ochilmadi. Quyidagi havolani bosing.';
      problemFallback.hidden = false;
      return;
    }
    whatsappWindow.opener = null;
    problemStatus.textContent = 'WhatsApp’da xabar tayyor. Tekshirib, o‘zingiz yuboring.';
    problemFallback.hidden = true;
  });
}
