/* Bolinhas de Natal, Papai Noel e renas saindo do mouse
   - Só no computador (mouse), só de 1º de dezembro a 6 de janeiro.
   - Respeita quem pediu menos animação no aparelho. */
(function () {
  const hoje = new Date(), mes = hoje.getMonth(), dia = hoje.getDate();
  const epoca = mes === 11 || (mes === 0 && dia <= 6);
  if (!epoca) return;
  if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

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
  addEventListener('mousemove', (e) => {
    const agora = performance.now();
    if (agora - ultimo < 22 || vivas > 90) return;
    if (Math.hypot(e.clientX - ux, e.clientY - uy) < 8) return;
    ultimo = agora; ux = e.clientX; uy = e.clientY;
    soltar(e); if (Math.random() < 0.6) soltar(e);
  }, { passive: true });

  // 1 em cada 4 é Papai Noel ou rena; o resto são bolinhas
  function soltar(e) {
    const b = document.createElement('span');
    const tam = 9 + Math.random() * 9, cor = CORES[Math.floor(Math.random() * CORES.length)];
    b.className = 'bola-natal'; b.setAttribute('aria-hidden', 'true');
    const sorte = Math.random();
    if (sorte < 0.25) {
      const t = 18 + Math.random() * 10;
      b.classList.add('figura'); b.textContent = sorte < 0.12 ? '🎅' : '🦌';
      b.style.width = b.style.height = t + 'px'; b.style.fontSize = t + 'px';
    } else {
      b.style.width = b.style.height = tam + 'px';
      b.style.background = `radial-gradient(circle at 35% 35%, ${cor}, ${cor} 55%, rgba(0,0,0,.35))`;
    }
    document.body.append(b); vivas++;

    const x = e.clientX - tam / 2, y = e.clientY - tam / 2;
    const dx = (Math.random() - 0.5) * 70, cai = 90 + Math.random() * 90, giro = (Math.random() - 0.5) * 120;
    b.animate([
      { transform: `translate(${x}px, ${y}px) scale(.4) rotate(0deg)`, opacity: 1 },
      { transform: `translate(${x + dx * 0.4}px, ${y + cai * 0.25}px) scale(1) rotate(${giro / 2}deg)`, opacity: 1, offset: 0.3 },
      { transform: `translate(${x + dx}px, ${y + cai}px) scale(.8) rotate(${giro}deg)`, opacity: 0 }
    ], { duration: 1100 + Math.random() * 600, easing: 'cubic-bezier(.3,.1,.6,1)' }).onfinish = () => { b.remove(); vivas--; };
  }
})();
