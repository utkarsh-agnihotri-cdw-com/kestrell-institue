import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

/**
 * loads and decorates the cards block
 * @param {Element} block The cards block element
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    moveInstrumentation(row, li);
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) {
        div.className = 'cards-card-image';
      } else {
        div.className = 'cards-card-body';
      }
    });

    // people variant: use initials when no image
    if (block.classList.contains('people') && !li.querySelector('.cards-card-image')) {
      const body = li.querySelector('.cards-card-body');
      const name = body?.querySelector('h3, h2, strong')?.textContent?.trim() || '';
      const initials = name
        .split(/\s+/)
        .filter(Boolean)
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
      const photo = document.createElement('div');
      photo.className = 'cards-card-image person-photo';
      photo.setAttribute('aria-hidden', 'true');
      photo.textContent = initials || '—';
      li.prepend(photo);
    }

    // icon/path variant: number from first strong/em or ordinal
    if ((block.classList.contains('icon') || block.classList.contains('path'))
      && !li.querySelector('.cards-card-image')) {
      const body = li.querySelector('.cards-card-body');
      let iconText = '';
      const iconEl = body?.querySelector('p:first-child');
      if (iconEl && iconEl.textContent.trim().length <= 4) {
        iconText = iconEl.textContent.trim();
        iconEl.remove();
      }
      if (iconText) {
        const icon = document.createElement('div');
        icon.className = 'cards-card-icon';
        icon.textContent = iconText;
        body?.prepend(icon);
      }
    }

    // values variant: extract leading number
    if (block.classList.contains('values')) {
      const body = li.querySelector('.cards-card-body');
      const numEl = body?.querySelector('p:first-child');
      if (numEl && /^\d+$/.test(numEl.textContent.trim())) {
        numEl.className = 'value-n';
      }
    }

    // portfolio variant: first short line as mark
    if (block.classList.contains('portfolio')) {
      const body = li.querySelector('.cards-card-body');
      const markEl = body?.querySelector('p:first-child');
      if (markEl && !markEl.querySelector('a') && markEl.textContent.trim().length < 40) {
        markEl.className = 'portfolio-mark';
      }
    }

    // news variant: first short p as category
    if (block.classList.contains('news')) {
      const body = li.querySelector('.cards-card-body');
      const cat = body?.querySelector('p:first-child');
      if (cat && cat.textContent.trim().length < 30 && !cat.querySelector('a')) {
        cat.className = 'news-cat';
      }
    }

    ul.append(li);
  });

  ul.querySelectorAll('picture > img').forEach((img) => {
    const optimizedPic = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    moveInstrumentation(img, optimizedPic.querySelector('img'));
    img.closest('picture').replaceWith(optimizedPic);
  });

  block.replaceChildren(ul);
}
