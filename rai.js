document.addEventListener('DOMContentLoaded', () => {
  // 1. Портфолио слайдери (4 чекит аркылуу башкаруу)
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  let currentSlide = 0;

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const slideIndex = Number(dot.getAttribute('data-index'));
      goToSlide(slideIndex);
    });
  });

  // 2. Көп берилүүчү суроолор (FAQ аккордеон)
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach((el) => el.classList.remove('open'));
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });

  // 3. Баасын эсептөө формасы (Өтүнмө жөнөтүү)
  const estimateForm = document.getElementById('estimateForm');
  const formFeedback = document.getElementById('formFeedback');

  if (estimateForm) {
    estimateForm.addEventListener('submit', (e) => {
      e.preventDefault();
      formFeedback.style.display = 'block';
      estimateForm.reset();

      setTimeout(() => {
        formFeedback.style.display = 'none';
      }, 6000);
    });
  }
});