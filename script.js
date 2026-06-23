// ============================================
// MARINHO BARBEARIA — script.js
// ============================================

// ── Menu mobile ──
const menuToggle = document.getElementById('menuToggle');
const menu = document.getElementById('menu');
const overlay = document.getElementById('menuOverlay');

function abrirMenu() {
  menu.classList.add('open');
  overlay.classList.add('show');
  menuToggle.classList.add('ativo');
  document.body.style.overflow = 'hidden';
}

function fecharMenu() {
  menu.classList.remove('open');
  overlay.classList.remove('show');
  menuToggle.classList.remove('ativo');
  document.body.style.overflow = '';
}

menuToggle.addEventListener('click', () => {
  menu.classList.contains('open') ? fecharMenu() : abrirMenu();
});

overlay.addEventListener('click', fecharMenu);
document.querySelectorAll('.menu a').forEach(link => {
  link.addEventListener('click', fecharMenu);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') fecharMenu();
});

// ── Acordeão mobile nas especialidades ──
function isMobile() {
  return window.innerWidth <= 900;
}

function configurarAcordiao() {
  const cards = document.querySelectorAll('#especialidades .card');

  cards.forEach(card => {
    // Remove estrutura anterior se já existir
    const jaTemHeader = card.querySelector('.card-header-mob');
    if (jaTemHeader) return;

    // Pega dados do card
    const img = card.querySelector('img');
    const h3 = card.querySelector('.card-text h3') || card.querySelector('h3');
    const textoOculto = card.querySelector('.texto-oculto p');

    const imgSrc = img ? img.src : '';
    const imgAlt = img ? img.alt : '';
    const titulo = h3 ? h3.textContent : '';
    const descricao = textoOculto ? textoOculto.textContent : '';

    // Cria header clicável
    const header = document.createElement('div');
    header.className = 'card-header-mob';
    header.innerHTML = `
      <div class="card-header-mob-left">
        <img src="${imgSrc}" alt="${imgAlt}">
        <h3>${titulo}</h3>
      </div>
      <span class="card-seta">▼</span>
    `;

    // Cria corpo expansível
    const body = document.createElement('div');
    body.className = 'card-body-mob';
    body.innerHTML = `<p>${descricao}</p>`;

    card.appendChild(header);
    card.appendChild(body);

    // Evento de toque e clique
    header.addEventListener('click', () => {
      const estaAberto = card.classList.contains('aberto');

      // Fecha todos
      cards.forEach(c => c.classList.remove('aberto'));

      // Abre o clicado se estava fechado
      if (!estaAberto) {
        card.classList.add('aberto');
      }
    });

    // Touch explícito para mobile
    header.addEventListener('touchend', (e) => {
      e.preventDefault();
      header.click();
    });
  });
}

// Inicializa e reinicializa ao redimensionar
if (isMobile()) configurarAcordiao();

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (isMobile()) configurarAcordiao();
  }, 200);
});

// ── Navbar escurece ao rolar ──
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.style.background = window.scrollY > 60
    ? 'rgba(0,0,0,0.98)'
    : '#000';
});

// ── Animação fade-in ──
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => observer.observe(el));

// ── Botão voltar ao topo ──
const voltarTopo = document.getElementById('voltarTopo');
window.addEventListener('scroll', () => {
  voltarTopo.classList.toggle('show', window.scrollY > 400);
});

voltarTopo.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Scroll suave nos links internos ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const id = this.getAttribute('href');
    if (id.length > 1) {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  });
});
