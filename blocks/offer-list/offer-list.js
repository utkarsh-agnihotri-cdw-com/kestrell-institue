import { moveInstrumentation } from '../../scripts/scripts.js';

/**
 * loads and decorates the offer-list block
 * @param {Element} block The offer-list block element
 */
export default function decorate(block) {
  const list = document.createElement('ul');
  list.className = 'offer-rows';

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    moveInstrumentation(row, li);

    const cells = [...row.children];
    const title = cells[0]?.textContent.trim() || '';
    const badge = cells[1]?.textContent.trim() || '';

    const strong = document.createElement('strong');
    strong.textContent = title;
    li.append(strong);

    if (badge) {
      const span = document.createElement('span');
      span.textContent = badge;
      li.append(span);
    }

    list.append(li);
  });

  block.replaceChildren(list);
}
