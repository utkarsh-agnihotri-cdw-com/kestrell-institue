import { moveInstrumentation } from '../../scripts/scripts.js';

/**
 * loads and decorates the tags block
 * @param {Element} block The tags block element
 */
export default function decorate(block) {
  const list = document.createElement('ul');
  list.className = 'tags-list';

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    moveInstrumentation(row, li);

    const link = row.querySelector('a');
    if (link) {
      link.className = 'tag';
      li.append(link);
    } else {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = row.textContent.trim();
      li.append(span);
    }

    list.append(li);
  });

  block.replaceChildren(list);
}
