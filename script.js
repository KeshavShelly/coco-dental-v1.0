const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    nav.style.flexDirection = 'column';
    nav.style.position = 'absolute';
    nav.style.top = '80px';
    nav.style.right = '1rem';
    nav.style.background = '#fff';
    nav.style.padding = '1rem';
    nav.style.border = '1px solid rgba(18,49,61,0.08)';
    nav.style.borderRadius = '16px';
    nav.style.boxShadow = '0 12px 30px rgba(18,49,61,0.12)';
  });
}

const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

const form = document.querySelector('.booking-form');
if (form) {
  const dateInput = form.querySelector('input[name="date"]');
  if (dateInput) {
    const today = new Date();
    dateInput.min = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0')
    ].join('-');
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const message = [
      'Hello Coco Dental, I would like to request an appointment.',
      `Name: ${formData.get('name')}`,
      `Phone: ${formData.get('phone')}`,
      `Treatment: ${formData.get('treatment')}`,
      formData.get('date') ? `Preferred date: ${formData.get('date')}` : ''
    ].filter(Boolean).join('\n');
    const whatsappUrl = `https://wa.me/919730666856?text=${encodeURIComponent(message)}`;
    const fallbackLink = form.querySelector('.form-fallback');
    if (fallbackLink) {
      fallbackLink.href = whatsappUrl;
    }

    const whatsappWindow = window.open(whatsappUrl, '_blank');
    if (whatsappWindow) {
      whatsappWindow.opener = null;
    } else if (fallbackLink) {
      fallbackLink.hidden = false;
      form.querySelector('.form-note').textContent = 'Your browser blocked the new tab. Use the link below to open WhatsApp and send your request.';
    }
  });
}

const carousel = document.querySelector('.clinic-carousel');
if (carousel) {
  const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
  const dots = Array.from(carousel.querySelectorAll('.carousel-dot'));
  const status = carousel.querySelector('.carousel-status');
  let activeIndex = 0;

  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.hidden = !isActive;
      slide.setAttribute('aria-hidden', String(!isActive));
    });

    dots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === activeIndex;
      dot.classList.toggle('is-active', isActive);
      if (isActive) {
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.removeAttribute('aria-current');
      }
    });

    if (status) {
      status.textContent = `Photo ${activeIndex + 1} of ${slides.length}`;
    }
  };

  carousel.querySelector('[data-carousel-prev]')?.addEventListener('click', () => {
    showSlide(activeIndex - 1);
  });

  carousel.querySelector('[data-carousel-next]')?.addEventListener('click', () => {
    showSlide(activeIndex + 1);
  });

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => showSlide(index));
  });
}
