export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`columns-${cols.length}-cols`);

  // setup image columns
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          picWrapper.classList.add('columns-img-col');
        }
      }

      // form-split: teal info pane is the column without a form
      if (block.classList.contains('form-split')) {
        if (col.querySelector('form, .form')) {
          col.classList.add('columns-form-col');
        } else {
          col.classList.add('columns-info-col');
        }
      }
    });
  });
}
