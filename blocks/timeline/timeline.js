import { moveInstrumentation } from '../../scripts/scripts.js';

/**
 * loads and decorates the timeline block
 * @param {Element} block The timeline block element
 */
export default function decorate(block) {
  const list = document.createElement('ol');
  list.className = 'timeline';

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    moveInstrumentation(row, li);

    const cells = [...row.children];
    const year = cells[0]?.textContent.trim() || '';
    const body = cells[1] || cells[0];

    if (year && cells.length >= 2) {
      const yearEl = document.createElement('div');
      yearEl.className = 'timeline-year';
      yearEl.textContent = year;
      li.append(yearEl);
      while (body.firstChild) li.append(body.firstChild);
    } else {
      // single cell: first line year, rest content
      const text = row.textContent.trim();
      const match = text.match(/^(\d{4})\s*(.*)/s);
      if (match) {
        const [, yearValue] = match;
        const yearEl = document.createElement('div');
        yearEl.className = 'timeline-year';
        yearEl.textContent = yearValue;
        li.append(yearEl);
        const heading = row.querySelector('h2, h3, h4');
        if (heading) li.append(heading);
        row.querySelectorAll('p').forEach((p) => li.append(p));
      } else {
        while (row.firstChild) li.append(row.firstChild);
      }
    }

    list.append(li);
  });

  block.replaceChildren(list);
}
