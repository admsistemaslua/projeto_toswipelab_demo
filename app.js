(() => {
  "use strict";

  const scene = document.getElementById("scene");
  const pages = ["Capa", "Projetos", "Web", "Flutter", "Redes"];
  const brand = 'PROJETO <span class="to">TO</span> <span class="swipe">SWIPE</span> <span class="lab">LAB</span>';
  let current = 0;

  function decor(file, className) {
    return `<img class="decor ${className}" src="assets/${file}" alt="" draggable="false">`;
  }

  function background(cover) {
    const rings = decor(cover ? "ring-cover.png" : "ring.png", "ring-top") +
      decor(cover ? "ring-cover.png" : "ring.png", "ring-bottom");
    return rings + (cover
      ? decor("cross.png", "cross-one") + decor("cross.png", "cross-two")
      : decor("diamond.png", "diamond") + decor("triangle.png", "triangle"));
  }

  function arrow(page, back = false) {
    const label = back ? "Voltar aos projetos" : "Conhecer projetos";
    return `<a class="art-button ${back ? "back" : ""}" href="#page-${page}" aria-label="${label}">
      <img src="assets/arrow.png" alt="" draggable="false">
    </a>`;
  }

  function cover() {
    return `<section class="cover-layout" aria-label="Capa">
      <h1 class="brand cover-title">${brand}</h1>
      <div class="gesture-demo">
        <a class="touch-pad" href="#page-1" aria-label="Conhecer projetos"></a>
        <img class="hand" src="assets/hand.gif" alt="" draggable="false">
      </div>
      <p class="intro">Conheça meus projetos em laboratórios de desenvolvimento, criados para lecionar noções iniciais e melhorar as metodologias de ensino! Todos visuais, no método clique e arraste!</p>
      ${arrow(1)}
    </section>`;
  }

  function selector() {
    const projects = [
      ["Web", "web-thumb.png"],
      ["Flutter", "flutter.png"],
      ["Redes", "redes-thumb.png"]
    ];
    const cards = projects.map(([name, file], index) =>
      `<a class="project-card" href="#page-${index + 2}">
        <img src="assets/${file}" alt="" draggable="false">
        <span>To Swipe Lab - ${name}</span>
      </a>`).join("");
    return `<section class="selector-layout" aria-label="Escolha um projeto">
      <h1 class="brand section-title">${brand}</h1>
      <div class="gallery">${cards}</div>
      <div class="hint">
        <p class="choose">Escolha um projeto,<br>veja a prévia!</p>
        <div class="tap-indicator" aria-hidden="true">
          <img class="tri" src="assets/triangle.png" alt="">
          <img class="pointer animated" src="assets/pointer-animated.gif" alt="">
          <img class="pointer still" src="assets/pointer.png" alt="">
        </div>
      </div>
      ${arrow(0, true)}
    </section>`;
  }

  function preview(page) {
    const files = { 2: "web.png", 3: "flutter.png", 4: "redes.png" };
    const name = pages[page];
    return `<section class="preview-layout" aria-label="Prévia ${name}">
      <div class="preview-area ${page === 3 ? "flutter" : ""}">
        <img src="assets/${files[page]}" alt="Prévia do laboratório ${name}" draggable="false">
      </div>
      <h2 class="brand preview-brand">${brand}</h2>
      ${arrow(1, true)}
    </section>`;
  }

  function render() {
    const match = location.hash.match(/^#page-([0-4])$/);
    const page = match ? Number(match[1]) : 0;
    const changed = current !== page;
    current = page;
    scene.className = `scene ${page === 0 ? "cover" : page === 1 ? "selector" : "preview"}`;
    scene.innerHTML = background(page === 0) +
      (page === 0 ? cover() : page === 1 ? selector() : preview(page));
    document.title = `${pages[page]} · Projeto To Swipe Lab`;
    if (changed) window.scrollTo(0, 0);
  }

  function go(page) {
    if (page >= 0 && page < pages.length && page !== current) {
      location.hash = `page-${page}`;
    }
  }

  window.addEventListener("hashchange", render);
  document.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const target = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: 4 }[event.key];
    if (target !== undefined) {
      event.preventDefault();
      go(target);
    }
  });

  let start = null;
  let suppressClick = false;
  scene.addEventListener("dragstart", event => event.preventDefault());
  scene.addEventListener("pointerdown", event => {
    start = { x: event.clientX, y: event.clientY, id: event.pointerId };
    suppressClick = false;
  });
  window.addEventListener("pointerup", event => {
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      suppressClick = true;
      go(current + (dx < 0 ? 1 : -1));
    }
    start = null;
  });
  window.addEventListener("pointercancel", () => { start = null; });
  scene.addEventListener("click", event => {
    if (suppressClick) {
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    }
  }, true);

  render();
})();
