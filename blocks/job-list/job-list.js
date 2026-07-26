import { moveInstrumentation } from '../../scripts/scripts.js';

/**
 * loads and decorates the job-list block
 * @param {Element} block The job-list block element
 */
export default function decorate(block) {
  const list = document.createElement('ul');
  list.className = 'jobs';

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    moveInstrumentation(row, li);

    const cells = [...row.children];
    const dept = cells[0]?.textContent.trim() || '';
    const titleCell = cells[1] || cells[0];
    const meta = cells[2]?.textContent.trim() || '';

    const link = titleCell?.querySelector('a');
    const titleText = link?.textContent.trim() || titleCell?.textContent.trim() || '';

    if (dept && cells.length >= 2) {
      const deptEl = document.createElement('span');
      deptEl.className = 'job-dept';
      deptEl.textContent = dept;
      li.append(deptEl);
    }

    const titleEl = document.createElement(link ? 'a' : 'span');
    titleEl.className = 'job-title';
    titleEl.textContent = titleText;
    if (link) titleEl.href = link.href;
    li.append(titleEl);

    if (meta) {
      const metaEl = document.createElement('span');
      metaEl.className = 'job-meta';
      metaEl.textContent = meta;
      li.append(metaEl);
    }

    list.append(li);
  });

  block.replaceChildren(list);
}
