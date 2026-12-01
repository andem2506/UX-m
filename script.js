// AOS initialization
AOS.init({
  once: true,
  duration: 700,
  offset: 80
});

const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

const favicon = document.getElementById('favicon');

  function updateFavicon() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      favicon.href = 'img/faviconwhte.png';
    } else {
      favicon.href = 'img/faviconblk.png';
    }
  }

  // Initial load
  updateFavicon();

  // Listen for changes in theme
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', updateFavicon);

// --- REMOVE CUSTOM CURSOR ---
// (All custom cursor DOM, GSAP, and event listeners removed)

// --- REMOVE BACKGROUND CANVAS ANIMATION ---
// (All canvas drawing logic, mouse tracking, and animation loop removed)

// --- Project Hover Animation (kept as-is) ---
const hoverableElements = document.querySelectorAll('#project-list li');
const projectCards = document.querySelectorAll('.project-display-window');
let activeProject = 'project1';

if (typeof gsap !== 'undefined') {
  hoverableElements.forEach((listItem, index) => {
    listItem.addEventListener('mouseenter', () => {
      const project = listItem.dataset.project;
      if (project !== activeProject) {
        projectCards.forEach(card => card.classList.remove('active'));
        document.getElementById(project).classList.add('active');
        gsap.to(document.getElementById(project), { opacity: 1, duration: 0.3 });
        activeProject = project;

        hoverableElements.forEach(item => item.classList.remove('active'));
        listItem.classList.add('active');
      }
    });

    gsap.fromTo(listItem, { opacity: 0, x: -20 }, {
      opacity: 1,
      x: 0,
      duration: 0.5,
      delay: 0.2 + index * 0.1,
      ease: 'easeOut',
    });
  });

  // ScrollTrigger for project cards
  gsap.utils.toArray('.project-display-window').forEach((card) => {
    ScrollTrigger.create({
      trigger: card,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => {
        const project = card.id;
        hoverableElements.forEach(item => {
          if (item.dataset.project === project) {
            projectCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            gsap.to(card, { opacity: 1, duration: 0.3 });
            activeProject = project;

            hoverableElements.forEach(item => item.classList.remove('active'));
            item.classList.add('active');
          }
        });
      },
      onEnterBack: () => {
        const project = card.id;
        hoverableElements.forEach(item => {
          if (item.dataset.project === project) {
            projectCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            gsap.to(card, { opacity: 1, duration: 0.3 });
            activeProject = project;

            hoverableElements.forEach(item => item.classList.remove('active'));
            item.classList.add('active');
          }
        });
      }
    });
  });
}

// --- Scroll to #moreprojects with offset ---
const scrollBtn = document.getElementById("scrollButton");
if (scrollBtn) {
  scrollBtn.addEventListener("click", function (e) {
    e.preventDefault();
    const section = document.getElementById("moreprojects");
    const offset = 100;
    window.scrollTo({
      top: section.offsetTop - offset,
      behavior: "smooth"
    });
  });
}

// Correct scroll with header offset
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          const header = document.getElementById('header-placeholder');
          const yOffset = header ? -header.offsetHeight : -100;
          const y = targetEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      });
    });
  }, 300);
});

// Modal logic (unchanged)
document.querySelectorAll('.openModal').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    document.getElementById('modal').classList.remove('hidden');
  });
});

document.getElementById('closeModal').addEventListener('click', function() {
  document.getElementById('modal').classList.add('hidden');
});

window.addEventListener('click', function(e) {
  const modal = document.getElementById('modal');
  if (e.target === modal) {
    modal.classList.add('hidden');
  }
});


 // Computational Architectural Canvas Engine Scope (Kinetic Facade Only)
 document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('arch-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let nodes = [];
  let cols = 0;
  let rows = 0;
  const spacing = 48;
  let time = 0;

  const mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000, isOver: false };

  function initGrid() {
    if (!canvas || !canvas.parentElement) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    
    width = rect.width || canvas.parentElement.clientWidth || 800;
    height = rect.height || canvas.parentElement.clientHeight || 380;
    
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.imageSmoothingEnabled = false;
    ctx.scale(dpr, dpr);

    cols = Math.floor(width / spacing);
    rows = Math.floor(height / spacing);

    nodes = [];
    const startX = (width - cols * spacing) / 2;
    const startY = (height - rows * spacing) / 2;

    for (let r = 0; r <= rows; r++) {
      for (let c = 0; c <= cols; c++) {
        const ox = startX + c * spacing;
        const oy = startY + r * spacing;
        nodes.push({
          x: ox,
          y: oy,
          originX: ox,
          originY: oy,
          vx: 0,
          vy: 0,
          r: r,
          c: c
        });
      }
    }
  }

  // Interactive Mouse Tracking
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.targetX = e.clientX - rect.left;
    mouse.targetY = e.clientY - rect.top;
    mouse.isOver = true;

    const coordsEl = document.getElementById('canvas-coords');
    if (coordsEl) {
      coordsEl.textContent = `X: ${mouse.targetX.toFixed(0)} / Y: ${mouse.targetY.toFixed(0)}`;
    }
  });

  canvas.addEventListener('mouseleave', () => {
    mouse.isOver = false;
    mouse.targetX = -1000;
    mouse.targetY = -1000;
  });

  canvas.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.touches[0].clientX - rect.left;
      mouse.targetY = e.touches[0].clientY - rect.top;
      mouse.isOver = true;
    }
  }, { passive: true });

  canvas.addEventListener('touchend', () => {
    mouse.isOver = false;
    mouse.targetX = -1000;
    mouse.targetY = -1000;
  });

  function updateNodes() {
    mouse.x += (mouse.targetX - mouse.x) * 0.15;
    mouse.y += (mouse.targetY - mouse.y) * 0.15;

    const pushRadius = 180;
    const maxForce = 45;

    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];

      const waveX = Math.sin(time + node.originY * 0.02) * 2;
      const waveY = Math.cos(time + node.originX * 0.02) * 2;

      let targetX = node.originX + waveX;
      let targetY = node.originY + waveY;

      const dx = mouse.x - node.originX;
      const dy = mouse.y - node.originY;
      const dist = Math.hypot(dx, dy);

      if (dist < pushRadius && mouse.isOver) {
        const force = (1 - dist / pushRadius) * maxForce;
        const angle = Math.atan2(dy, dx);
        targetX -= Math.cos(angle) * force * 1.2;
        targetY -= Math.sin(angle) * force * 1.2;
      }

      node.vx += (targetX - node.x) * 0.1;
      node.vy += (targetY - node.y) * 0.1;
      node.vx *= 0.78;
      node.vy *= 0.78;

      node.x += node.vx;
      node.y += node.vy;
    }
  }

  function renderMashrabiyaFacade() {
    const hexRadius = spacing * 0.9;
    const h = hexRadius * Math.sqrt(3) / 2;

    for (let r = 0; r <= rows; r++) {
      for (let c = 0; c <= cols; c++) {
        const idx = r * (cols + 1) + c;
        const node = nodes[idx];
        if (!node) continue;

        const cx = node.x;
        const cy = node.y + (c % 2 === 1 ? h * 0.5 : 0);

        const dx = mouse.x - cx;
        const dy = mouse.y - cy;
        const dist = Math.hypot(dx, dy);

        const influence = Math.max(0, 1 - dist / 220);
        const wave = (Math.sin(time * 1.5 + (cx + cy) * 0.008) + 1) * 0.15;
        const apertureFactor = Math.min(0.92, Math.max(0.12, 0.25 + influence * 0.6 + wave));

        for (let i = 0; i < 6; i++) {
          const a1 = (i * Math.PI) / 3;
          const a2 = ((i + 1) * Math.PI) / 3;
          const midA = (a1 + a2) / 2;

          const p1x = cx + Math.cos(a1) * (hexRadius * 0.48);
          const p1y = cy + Math.sin(a1) * (hexRadius * 0.48);
          const p2x = cx + Math.cos(a2) * (hexRadius * 0.48);
          const p2y = cy + Math.sin(a2) * (hexRadius * 0.48);

          const innerDist = hexRadius * 0.48 * (1 - apertureFactor);
          const inX = cx + Math.cos(midA) * innerDist;
          const inY = cy + Math.sin(midA) * innerDist;

          ctx.beginPath();
          ctx.moveTo(p1x, p1y);
          ctx.lineTo(p2x, p2y);
          ctx.lineTo(inX, inY);
          ctx.closePath();

          if (influence > 0.05) {
            ctx.fillStyle = `rgba(13, 13, 13, ${(0.05 + influence * 0.18).toFixed(2)})`;
            ctx.fill();
            ctx.strokeStyle = '#0D0D0D';
            ctx.lineWidth = 0.9;
          } else {
            ctx.strokeStyle = '#D0CEC5';
            ctx.lineWidth = 0.6;
          }
          ctx.stroke();

          ctx.fillStyle = dist < 180 ? '#0D0D0D' : '#BEBBB2';
          ctx.fillRect(inX - 1, inY - 1, 2, 2);
        }
      }
    }
  }

  function animate() {
    time += 0.025;
    updateNodes();

    ctx.clearRect(0, 0, width, height);
    renderMashrabiyaFacade();

    requestAnimationFrame(animate);
  }

  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(initGrid, 100);
  });

  setTimeout(() => {
    initGrid();
    animate();
  }, 50);
});