// Enhanced spider cursor with rotation, pulsing animation, and graceful fallback

// The script runs once the DOM is ready. It creates a single spider image and a trailing circle.
// The default cursor is hidden only after the SVG loads successfully.
// On touch‑enabled devices the custom cursor is entirely disabled.

document.addEventListener('DOMContentLoaded', () => {
  const isHoverable = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!isHoverable) return; // skip on touch devices

  // Create spider element
  const spider = document.createElement('img');
  spider.src = 'assets/spider.svg';
  spider.classList.add('spider-cursor');
  // Basic styling – fixed position, high z‑index, no pointer events
  Object.assign(spider.style, {
    position: 'fixed',
    pointerEvents: 'none',
    width: '40px',
    height: '40px',
    // centre the image on the pointer (half of width/height)
    transform: 'translate(-20px, -20px)',
    transition: 'transform 0.08s linear',
    zIndex: '99999',
    // soft pink glow
    filter: 'drop-shadow(0 0 6px rgba(255,102,178,0.8))',
  });

  // Create trailing element – a faint pink circle that follows the cursor
  const trail = document.createElement('div');
  Object.assign(trail.style, {
    position: 'fixed',
    pointerEvents: 'none',
    width: '16px',
    height: '16px',
    background: 'rgba(255,150,200,0.3)',
    borderRadius: '50%',
    backdropFilter: 'blur(2px)',
    transition: 'transform 0.1s linear',
    zIndex: '99999',
  });

  // Append elements once the SVG has loaded successfully.
  // If loading fails we simply do not add them and leave the native cursor.
  spider.onload = () => {
    document.body.classList.add('custom-cursor'); // hide native cursor (media‑query applies)
    document.body.appendChild(spider);
    document.body.appendChild(trail);
  };
  // No onerror handling needed – we just skip adding custom cursor.

  let lastX = 0, lastY = 0;
  document.addEventListener('mousemove', e => {
    const { clientX, clientY } = e;
    const dx = clientX - lastX;
    const dy = clientY - lastY;
    const angle = Math.atan2(dy, dx);
    // Position spider – centered and rotated to direction of movement
    spider.style.transform = `translate(${clientX - 20}px, ${clientY - 20}px) rotate(${angle}rad)`;
    // Trail follows slightly behind
    const followX = clientX - dx * 0.2;
    const followY = clientY - dy * 0.2;
    trail.style.transform = `translate(${followX - 8}px, ${followY - 8}px)`;
    lastX = clientX; lastY = clientY;
  });
});

// Updated spider cursor script – creates one spider and one trailing element

document.addEventListener('DOMContentLoaded', function () {
  // Only activate on devices with hover capability (desktop)
  const isHoverable = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!isHoverable) return; // leave normal cursor on touch devices

  const body = document.body;

  // Create spider image element (will be added after successful load)
  const spider = document.createElement('img');
  spider.src = 'assets/spider.svg';
  spider.classList.add('spider-cursor');
  spider.style.position = 'fixed';
  spider.style.width = '40px';
  spider.style.height = '40px';
  spider.style.pointerEvents = 'none';
  spider.style.zIndex = '99999';
  spider.style.filter = 'drop-shadow(0 0 6px rgba(255,102,178,0.6))';
  spider.style.opacity = '0'; // hidden until SVG loads

  // Create a subtle trailing element
  const trail = document.createElement('div');
  trail.style.position = 'fixed';
  trail.style.width = '20px';
  trail.style.height = '20px';
  trail.style.background = 'rgba(255,150,200,0.3)';
  trail.style.borderRadius = '50%';
  trail.style.pointerEvents = 'none';
  trail.style.zIndex = '99999';
  trail.style.transition = 'transform 0.08s linear, opacity 0.2s';
  trail.style.opacity = '0';

  // Append elements only after the SVG has successfully loaded
  spider.onload = function () {
    body.appendChild(spider);
    body.appendChild(trail);
    // Hide the default cursor now that the custom one is ready
    body.classList.add('custom-cursor');
    spider.style.opacity = '1';
    trail.style.opacity = '1';
  };

  spider.onerror = function () {
    // If the SVG cannot be loaded, keep the normal cursor and do nothing else
    console.error('Failed to load spider cursor SVG');
  };

  let lastX = 0,
    lastY = 0;
  document.addEventListener('mousemove', function (e) {
    const { clientX, clientY } = e;
    const dx = clientX - lastX;
    const dy = clientY - lastY;
    const angle = Math.atan2(dy, dx);
    // Center spider on the pointer (40px size => offset 20px)
    spider.style.transform = `translate(${clientX - 20}px, ${clientY - 20}px) rotate(${angle}rad)`;
    // Trail follows slightly behind
    const followX = clientX - dx * 0.2;
    const followY = clientY - dy * 0.2;
    trail.style.transform = `translate(${followX - 10}px, ${followY - 10}px)`;
    lastX = clientX;
    lastY = clientY;
  });
});
  // Detect if the device supports hover (i.e., not a touch device)
  const isHoverable = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!isHoverable) return; // skip custom cursor on touch devices

  // Add class to body for custom cursor styling (hides default cursor)
  document.body.classList.add('custom-cursor');

  // Create the spider cursor element
  const spider = document.createElement('img');
  spider.src = 'assets/spider.svg';
  spider.classList.add('spider-cursor');
  spider.style.position = 'fixed';
  spider.style.pointerEvents = 'none';
  spider.style.width = '32px';
  spider.style.height = '32px';
  spider.style.transform = 'translate(-16px, -16px)'; // center on cursor
  spider.style.transition = 'transform 0.08s linear';
  document.body.appendChild(spider);

  // Create a trailing web element (a faint pink circle that follows)
  const trail = document.createElement('div');
  trail.style.position = 'fixed';
  trail.style.pointerEvents = 'none';
  trail.style.width = '16px';
  trail.style.height = '16px';
  trail.style.background = 'rgba(255,150,200,0.3)';
  trail.style.borderRadius = '50%';
  trail.style.backdropFilter = 'blur(2px)';
  trail.style.transition = 'transform 0.1s linear';
  document.body.appendChild(trail);

  let lastX = 0, lastY = 0;
  document.addEventListener('mousemove', function(e) {
    const { clientX, clientY } = e;
    const dx = clientX - lastX;
    const dy = clientY - lastY;
    const angle = Math.atan2(dy, dx); // direction of movement
    const followX = clientX - dx * 0.2;
    const followY = clientY - dy * 0.2;
    // Position spider with rotation
    spider.style.transform = `translate(${clientX - 16}px, ${clientY - 16}px) rotate(${angle}rad)`;
    // Position trail slightly behind the cursor
    trail.style.transform = `translate(${followX - 8}px, ${followY - 8}px)`;
    lastX = clientX; lastY = clientY;
  });
});
