import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

/**
 * loads and decorates the logo-strip block
 * @param {Element} block The logo-strip block element
 */
export default function decorate(block) {
  const strip = document.createElement('div');
  strip.className = 'logo-strip-track';
  strip.setAttribute('aria-label', 'Partners');

  [...block.children].forEach((row) => {
    const chip = document.createElement('div');
    chip.className = 'logo-chip';
    moveInstrumentation(row, chip);

    const pic = row.querySelector('picture');
    if (pic) {
      const img = pic.querySelector('img');
      if (img) {
        const optimized = createOptimizedPicture(img.src, img.alt, false, [{ width: '200' }]);
        moveInstrumentation(img, optimized.querySelector('img'));
        chip.append(optimized);
      } else {
        chip.append(pic);
      }
    } else {
      chip.textContent = row.textContent.trim();
    }

    strip.append(chip);
  });

  block.replaceChildren(strip);
}
