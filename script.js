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
  const frameCount = 80; // Based on list_dir output

  // Directory and filename prefix
  const dir = 'Pieces_falling_near_bottom_delpmaspu__000';
  const prefix = 'Pieces_falling_near_bottom_delpmaspu__';

  const currentFrame = (index) =>
    `${dir}/${prefix}${index.toString().padStart(3, '0')}.jpg`;

  const images = [];
  let loadedImages = 0;
  const animationState = { frame: 0 };

  // Preload images
  for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
    img.onload = () => {
      loadedImages++;
      if (loadedImages === 1) {
        // Render first frame as soon as it's loaded
        render(0);
      }
      if (loadedImages === frameCount) {
        startAnimation();
      }
    };
    images.push(img);
  }

  function render(index) {
    if (!images[index]) return;

    // Handle canvas sizing correctly
    const img = images[index];
    const canvasWidth = window.innerWidth;
    const canvasHeight = window.innerHeight;

    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    // Calculate crop/scale (cover)
    const scale = Math.max(canvasWidth / img.width, canvasHeight / img.height);
    const x = canvasWidth / 2 - (img.width / 2) * scale;
    const y = canvasHeight / 2 - (img.height / 2) * scale;

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, x, y, img.width * scale, img.height * scale);
  }

  function startAnimation() {
    let lastTime = 0;
    const fps = 24; // Standard cinematic FPS
    const interval = 1000 / fps;

    function loop(timestamp) {
      const deltaTime = timestamp - lastTime;

      if (deltaTime > interval) {
        lastTime = timestamp - (deltaTime % interval);

        if (animationState.frame < frameCount - 1) {
          animationState.frame++;
          render(animationState.frame);
        } else {
          return; // Stop the animation
        }
      }

      requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);
  }

  // Handle Resize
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
