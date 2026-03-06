/**
 * Grupo Vieira Júnior - Landing Page Script
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeroAnimation();
  initScrollHeader();
  initRevealAnimations();
});

/**
 * 1. Hero Image Sequence Animation
 */
function initHeroAnimation() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const context = canvas.getContext('2d');
  const frameCount = 80;
  const startThreshold = 15; // Start animation after 15 frames are loaded

  const dir = 'Pieces_falling_near_bottom_delpmaspu__000';
  const prefix = 'Pieces_falling_near_bottom_delpmaspu__';

  const currentFrame = (index) =>
    `${dir}/${prefix}${index.toString().padStart(3, '0')}.jpg`;

  const images = [];
  let loadedImages = 0;
  let animationStarted = false;
  const animationState = { frame: 0 };

  // Preload images
  for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
    img.onload = () => {
      loadedImages++;

      // Render first frame as soon as it's ready and fade in
      if (i === 0) {
        render(0);
        canvas.classList.add('loaded');
      }

      // Start animation once we have enough frames buffered or all loaded
      if (
        !animationStarted &&
        (loadedImages >= startThreshold || loadedImages === frameCount)
      ) {
        animationStarted = true;
        startAnimation();
      }
    };
    images.push(img);
  }

  function render(index) {
    const img = images[index];
    if (!img || !img.complete) return;

    const canvasWidth = window.innerWidth;
    const canvasHeight = window.innerHeight;

    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    const scale = Math.max(canvasWidth / img.width, canvasHeight / img.height);
    const x = canvasWidth / 2 - (img.width / 2) * scale;
    const y = canvasHeight / 2 - (img.height / 2) * scale;

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, x, y, img.width * scale, img.height * scale);
  }

  function startAnimation() {
    let lastTime = performance.now();
    const fps = 24;
    const interval = 1000 / fps;

    function loop(timestamp) {
      const deltaTime = timestamp - lastTime;

      if (deltaTime > interval) {
        lastTime = timestamp - (deltaTime % interval);

        // Only progress if the next image is actually loaded
        const nextFrame = animationState.frame + 1;
        if (nextFrame < frameCount) {
          if (images[nextFrame] && images[nextFrame].complete) {
            animationState.frame = nextFrame;
            render(animationState.frame);
          }
        } else {
          return; // Stop at the end
        }
      }

      requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', () => {
    render(animationState.frame);
  });
}

/**
 * 2. Scroll Header effect
 */
function initScrollHeader() {
  const header = document.querySelector('.header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/**
 * 3. Reveal Animations on Scroll
 */
function initRevealAnimations() {
  const observerOptions = {
    threshold: 0.1,
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Apply to sections and specific elements
  const revealElements = [
    ...document.querySelectorAll('.section'),
    ...document.querySelectorAll('.card'),
    ...document.querySelectorAll('.timeline-item'),
  ];

  revealElements.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)';
    revealObserver.observe(el);
  });
}

// Custom reveal styles handled in CSS for better performance, but activated via class
document.body.insertAdjacentHTML(
  'beforeend',
  `
<style>
    .revealed {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
</style>
`,
);
