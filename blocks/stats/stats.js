import { moveInstrumentation } from '../../scripts/scripts.js';

/**
 * loads and decorates the stats block
 * @param {Element} block The stats block element
 */
export default function decorate(block) {
  const list = document.createElement('div');
  list.className = 'stats-grid';
  list.setAttribute('role', 'list');

  [...block.children].forEach((row) => {
    const item = document.createElement('div');
    item.className = 'stat';
    item.setAttribute('role', 'listitem');
    moveInstrumentation(row, item);

    const cells = [...row.children];
    const number = cells[0]?.textContent.trim() || '';

    // Support 2-col (number | label+text) or 3-col (number | label | text)
    if (cells.length >= 3) {
      item.innerHTML = `
        <div class="stat-num">${number}</div>
        <div class="stat-label">${cells[1].textContent.trim()}</div>
        <div class="stat-text">${cells[2].innerHTML}</div>
      `;
    } else if (cells.length === 2) {
      const body = cells[1];
      const labelEl = body.querySelector('h3, h4, strong, p');
      const labelText = labelEl ? labelEl.textContent.trim() : '';
      if (labelEl) labelEl.remove();
      item.innerHTML = `
        <div class="stat-num">${number}</div>
        <div class="stat-label">${labelText}</div>
        <div class="stat-text">${body.innerHTML}</div>
      `;
    } else {
      item.innerHTML = `<div class="stat-text">${row.innerHTML}</div>`;
    }

    list.append(item);
  });

  block.replaceChildren(list);
}
