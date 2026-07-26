/**
 * loads and decorates the hero block
 * @param {Element} block The hero block element
 */
export default function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  // Collect image and content
  let picture;
  const contentParts = [];

  rows.forEach((row) => {
    [...row.children].forEach((col) => {
      const pic = col.querySelector('picture');
      if (pic && !picture) {
        picture = pic;
      } else if (col.textContent.trim() || col.querySelector('a, picture')) {
        contentParts.push(col);
      }
    });
  });

  // Detect variant: home if image present and not explicitly page
  const isPage = block.classList.contains('page');
  const isHome = block.classList.contains('home') || (!isPage && picture);

  if (isHome) {
    block.classList.add('home');
  } else {
    block.classList.add('page');
  }

  block.replaceChildren();

  if (picture && isHome) {
    const media = document.createElement('div');
    media.className = 'hero-media';
    media.setAttribute('aria-hidden', 'true');
    media.append(picture);
    block.append(media);
  }

  const content = document.createElement('div');
  content.className = 'hero-content';
  contentParts.forEach((part) => {
    while (part.firstChild) content.append(part.firstChild);
  });

  // If page variant still has an unused picture, skip overlay media
  if (picture && !isHome) {
    // page heroes typically have no background image in the mockup
  }

  block.append(content);
}
