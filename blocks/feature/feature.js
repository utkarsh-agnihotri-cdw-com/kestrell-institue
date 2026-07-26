import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

/**
 * loads and decorates the feature showcase block
 * @param {Element} block The feature block element
 */
export default function decorate(block) {
  const items = [...block.children].map((row) => {
    const item = document.createElement('article');
    moveInstrumentation(row, item);

    const cells = [...row.children];
    let picture;
    let tag = '';
    let title = '';
    let text = '';

    cells.forEach((cell) => {
      const pic = cell.querySelector('picture');
      if (pic && !picture) {
        picture = pic;
        return;
      }
      const heading = cell.querySelector('h2, h3, h4');
      if (heading && !title) {
        title = heading.outerHTML;
        heading.remove();
      }
      const paragraphs = [...cell.querySelectorAll('p')];
      paragraphs.forEach((p, i) => {
        if (i === 0 && p.textContent.trim().length < 40 && !tag) {
          tag = p.textContent.trim();
        } else {
          text += p.outerHTML;
        }
      });
      // leftover content without p tags
      if (!paragraphs.length && cell.textContent.trim() && !pic) {
        text += cell.innerHTML;
      }
    });

    if (picture) {
      const img = picture.querySelector('img');
      if (img) {
        const optimized = createOptimizedPicture(img.src, img.alt, false, [{ width: '1200' }]);
        moveInstrumentation(img, optimized.querySelector('img'));
        item.append(optimized);
      } else {
        item.append(picture);
      }
    }

    const copy = document.createElement('div');
    copy.className = 'feature-copy';
    if (tag) {
      const tagEl = document.createElement('span');
      tagEl.className = 'feature-tag';
      tagEl.textContent = tag;
      copy.append(tagEl);
    }
    if (title) copy.insertAdjacentHTML('beforeend', title);
    if (text) copy.insertAdjacentHTML('beforeend', text);
    item.append(copy);

    return item;
  });

  const stack = document.createElement('div');
  stack.className = 'feature-stack';

  if (items[0]) {
    items[0].classList.add('feature-main');
    stack.append(items[0]);
  }

  if (items.length > 1) {
    const side = document.createElement('div');
    side.className = 'feature-side-stack';
    items.slice(1).forEach((item) => {
      item.classList.add('feature-side');
      side.append(item);
    });
    stack.append(side);
  }

  block.replaceChildren(stack);
}
