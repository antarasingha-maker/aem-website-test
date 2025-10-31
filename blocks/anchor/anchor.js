/**
 * Anchor Links Block (EDS format)
 * Auto-generates a sticky, responsive nav from all <h2> elements on the page.
 */
export default function decorate(block) {
  // Create nav elements
  const nav = document.createElement('nav');
  const ul = document.createElement('ul');
  nav.append(ul);

  // Find all H2s within the main content area
  const main = document.querySelector('main');
  const headings = main ? main.querySelectorAll('h2') : [];

  if (!headings.length) {
    block.remove(); // no headings, no anchor bar
    return;
  }

  // Build anchor links
  headings.forEach((h2) => {
    // Ensure each H2 has a valid id
    if (!h2.id) {
      const id = h2.textContent
        .toLowerCase()
        .trim()
        .replace(/[^\w]+/g, '-');
      h2.id = id;
    }

    // Create list item and link
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.textContent = h2.textContent.trim();
    a.href = `#${h2.id}`;
    li.append(a);
    ul.append(li);
  });

  // Add nav + toggle button to block
  const toggle = document.createElement('button');
  toggle.className = 'anchor-links-toggle';
  toggle.setAttribute('aria-label', 'Toggle anchor links');
  toggle.innerHTML = '&#9776;';
  block.append(toggle, nav);

  // Toggle mobile menu
  toggle.addEventListener('click', () => {
    block.classList.toggle('open');
  });

  // Highlight current section while scrolling
  window.addEventListener('scroll', () => {
    const anchors = block.querySelectorAll('a');
    let current = '';
    headings.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (scrollY >= sectionTop) current = section.id;
    });
    anchors.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  });
}
