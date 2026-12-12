/* Bolinhas de Natal, Papai Noel e renas saindo do mouse (versão discreta: pequenas, poucas e rápidas)
   + arvorezinhas de Natal estourando a cada clique ou toque (computador e celular).
   - Rastro do mouse só no computador; tudo só de 1º de dezembro a 6 de janeiro.
   - Respeita quem pediu menos animação no aparelho. */
(function () {
  const hoje = new Date(), mes = hoje.getMonth(), dia = hoje.getDate();
  const epoca = mes === 11 || (mes === 0 && dia <= 6);
  if (!epoca) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const temMouse = matchMedia('(pointer: fine)').matches;

  const CORES = ['#6e1423', '#c9a86a', '#b3262e', '#2f5d3a', '#e8d3a8'];
  const estilo = document.createElement('style');
  estilo.textContent = `
    .bola-natal { position: fixed; left: 0; top: 0; z-index: 9999; pointer-events: none; border-radius: 50%; will-change: transform, opacity; }
    .bola-natal::before { content: ""; position: absolute; left: 50%; top: -22%; width: 34%; height: 24%; transform: translateX(-50%); background: #c9a86a; border-radius: 2px 2px 1px 1px; }
    .bola-natal.figura { border-radius: 0; background: none !important; display: grid; place-items: center; line-height: 1; }
    .bola-natal.figura::before, .bola-natal.figura::after { display: none; }
    .bola-natal::after { content: ""; position: absolute; left: 22%; top: 18%; width: 28%; height: 28%; border-radius: 50%; background: rgba(255,255,255,.55); }`;
  document.head.append(estilo);

  let ultimo = 0, vivas = 0, ux = 0, uy = 0;
  // A cada clique (ou toque no celular): estoura um punhado de arvorezinhas de Natal, com estrelinhas e bolinhas
  const arvore = (verde) => `<svg viewBox="0 0 24 30" width="100%" height="100%" aria-hidden="true"><path d="M12 3 4.5 13h3.2L3 20.5h4.3L2 27h20l-5.3-6.5H21L16.3 13h3.2z" fill="${verde}"/><rect x="10.3" y="26.5" width="3.4" height="3.5" rx=".6" fill="#7a4a2a"/><path d="M12 .2l1 2.1 2.3.3-1.7 1.6.4 2.3L12 5.4 9.9 6.5l.4-2.3-1.7-1.6 2.3-.3z" fill="#c9a86a"/><circle cx="9" cy="16" r="1.1" fill="#b3262e"/><circle cx="15" cy="19" r="1.1" fill="#c9a86a"/><circle cx="10.5" cy="23" r="1.1" fill="#e8d3a8"/><circle cx="14" cy="11.5" r="1" fill="#b3262e"/></svg>`;
  let estouros = 0;
  addEventListener('pointerdown', (e) => {
    if (estouros > 3) return;
    estouros++; setTimeout(() => estouros--, 900);
    const n = 7;
    for (let i = 0; i < n; i++) {
      const el = document.createElement('span');
      el.className = 'bola-natal figura'; el.setAttribute('aria-hidden', 'true');
      const ehArvore = i % 3 !== 2;
      const t = ehArvore ? 18 + Math.random() * 10 : 9 + Math.random() * 4;
      el.style.width = t + 'px'; el.style.height = (ehArvore ? t * 1.25 : t) + 'px';
      if (ehArvore) el.innerHTML = arvore(Math.random() < .75 ? '#2f5d3a' : '#3f7a4c');
      else { el.classList.remove('figura'); const cor = CORES[Math.floor(Math.random() * CORES.length)]; el.style.borderRadius = '50%'; el.style.background = `radial-gradient(circle at 35% 35%, ${cor}, ${cor} 55%, rgba(0,0,0,.35))`; }
      document.body.append(el);
      const ang = (-Math.PI / 2) + (i - (n - 1) / 2) * 0.42 + (Math.random() - .5) * .25;
      const dist = 50 + Math.random() * 45;
      const x = e.clientX - t / 2, y = e.clientY - t / 2;
      const px = x + Math.cos(ang) * dist, py = y + Math.sin(ang) * dist;
      const giro = (Math.random() - .5) * 70;
      el.animate([
        { transform: `translate(${x}px, ${y}px) scale(.3) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${px}px, ${py}px) scale(1) rotate(${giro / 2}deg)`, opacity: 1, offset: .45 },
        { transform: `translate(${px + Math.cos(ang) * 10}px, ${py + 70}px) scale(.85) rotate(${giro}deg)`, opacity: 0 }
      ], { duration: 1100 + Math.random() * 300, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = () => el.remove();
    }
  }, { passive: true });

  if (temMouse) addEventListener('mousemove', (e) => {
    const agora = performance.now();
    if (agora - ultimo < 70 || vivas > 24) return;
    if (Math.hypot(e.clientX - ux, e.clientY - uy) < 18) return;
    ultimo = agora; ux = e.clientX; uy = e.clientY;
    soltar(e);
  }, { passive: true });

  // 1 em cada 4 é Papai Noel ou rena; o resto são bolinhas
  function soltar(e) {
    const b = document.createElement('span');
    const tam = 5 + Math.random() * 5, cor = CORES[Math.floor(Math.random() * CORES.length)];
    b.className = 'bola-natal'; b.setAttribute('aria-hidden', 'true');
    const sorte = Math.random();
    if (sorte < 0.15) {
      const t = 12 + Math.random() * 5;
      b.classList.add('figura'); b.textContent = sorte < 0.12 ? '🎅' : '🦌';
      b.style.width = b.style.height = t + 'px'; b.style.fontSize = t + 'px';
    } else {
      b.style.width = b.style.height = tam + 'px';
      b.style.background = `radial-gradient(circle at 35% 35%, ${cor}, ${cor} 55%, rgba(0,0,0,.35))`;
    }
    document.body.append(b); vivas++;

    const x = e.clientX - tam / 2, y = e.clientY - tam / 2;
    const dx = (Math.random() - 0.5) * 40, cai = 50 + Math.random() * 50, giro = (Math.random() - 0.5) * 120;
    b.animate([
      { transform: `translate(${x}px, ${y}px) scale(.4) rotate(0deg)`, opacity: .75 },
      { transform: `translate(${x + dx * 0.4}px, ${y + cai * 0.25}px) scale(1) rotate(${giro / 2}deg)`, opacity: .75, offset: 0.3 },
      { transform: `translate(${x + dx}px, ${y + cai}px) scale(.8) rotate(${giro}deg)`, opacity: 0 }
    ], { duration: 800 + Math.random() * 400, easing: 'cubic-bezier(.3,.1,.6,1)' }).onfinish = () => { b.remove(); vivas--; };
  }
})();
