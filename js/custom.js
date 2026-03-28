// mobile/tablet screen tap button, then hover code start
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('touchstart', () => btn.classList.add('bg-[#4CAF4F]', 'text-white'));
  btn.addEventListener('touchend', () => btn.classList.remove('bg-[#4CAF4F]', 'text-white'));
});
// mobile/tablet screen tap button, then hover code end

// banner slide code start
const slides = document.querySelectorAll(".slide");
      const dots = document.querySelectorAll(".dot");
      let index = 0;
      let timer;

      function showSlide(i) {
        slides.forEach((slide, idx) => {
          slide.classList.remove("active", "prev");
          if (idx === i) {
            slide.classList.add("active");
          } else if (idx === (i - 1 + slides.length) % slides.length) {
            slide.classList.add("prev");
          }
        });

        dots.forEach((dot, idx) => {
          dot.classList.toggle("bg-green-600", idx === i);
          dot.classList.toggle("bg-gray-300", idx !== i);
        });

        index = i;
      }

      function nextSlide() {
        const nextIndex = (index + 1) % slides.length;
        showSlide(nextIndex);
      }

      // autoplay
      function startAutoPlay() {
        timer = setInterval(nextSlide, 9000);
      }

      function stopAutoPlay() {
        clearInterval(timer);
      }

      // dot click event
      dots.forEach((dot, idx) => {
        dot.addEventListener("click", () => {
          stopAutoPlay();
          showSlide(idx);
          startAutoPlay();
        });
      });

      // initial
      showSlide(index);
      startAutoPlay();
// banner slide code end

// number counting code start
// === General Easing Function ===
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

// === Reusable Counter Function ===
function startCounter(elementId, target, duration) {
  const element = document.getElementById(elementId);
  let startTime = null;

  function animate(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOutCubic(progress);

    const current = Math.floor(eased * target);
    element.textContent = current.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      element.textContent = target.toLocaleString();
    }
  }

  requestAnimationFrame(animate);
}

// === Start all counters when section appears ===
window.addEventListener('DOMContentLoaded', () => {
  startCounter('membersCounter', 2245341, 9000);
  startCounter('clubsCounter', 46328, 9000);
  startCounter('eventsCounter', 828867, 9000);
  startCounter('paymentsCounter', 1926436, 9000);
});
// number counting code end