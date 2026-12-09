const SERIES = [
  {
    id: 'concreto',
    num: '01',
    name: 'Concreto Brutalista',
    grade: 'Cycles · FilmLook',
    resolution: '3000×2000',
    cams: [
      { label: '01', src: 'media/cocina1-cam01.webp', alt: 'Comedor monolítico en concreto aparente con escultura de roca y sillas negras' },
      { label: '02', src: 'media/cocina1-cam02.webp', alt: 'Concreto Brutalista — encuadre lateral de mesa y muro encofrado' },
      { label: '03', src: 'media/cocina1-cam03.webp', alt: 'Concreto Brutalista — detalle de luz natural sobre concreto y roca' },
      { label: '04', src: 'media/cocina1-cam04.webp', alt: 'Concreto Brutalista — perspectiva amplia del espacio arquitectónico' }
    ]
  },
  {
    id: 'pizarra',
    num: '02',
    name: 'Cocina Pizarra',
    grade: 'Cycles · DaVinci sRGB',
    resolution: '3000×2000',
    cams: [
      { label: '01', src: 'media/cocina2-cam01.webp', alt: 'Cocina gris pizarra con granito, mesa de nogal y vela bajo lluvia' },
      { label: '02', src: 'media/cocina2-cam02.webp', alt: 'Cocina Pizarra — encuadre hacia barra y carpintería oscura' },
      { label: '03', src: 'media/cocina2-cam04.webp', alt: 'Cocina Pizarra — detalle de atmósfera y reflejos en la ventana' }
    ]
  },
  {
    id: 'oliva',
    num: '03',
    name: 'Galería Oliva',
    grade: 'Cycles · FilmOlive',
    resolution: '3000×2000',
    cams: [
      { label: '01', src: 'media/cocina3-cam01.webp', alt: 'Cocina en galería gris oliva con salpicadero de madera y luz LED' },
      { label: '02', src: 'media/cocina3-cam02.webp', alt: 'Galería Oliva — vista axial de mobiliario y luz rasante' }
    ]
  },
  {
    id: 'aurora',
    num: '04',
    name: 'Cocina Aurora',
    grade: 'Cycles · Aurora',
    resolution: '3000×2000',
    cams: [
      { label: '01', src: 'media/cocina4-cam01.webp', alt: 'Cocina contemporánea con terrazo, roble e isla de nogal oscuro' },
      { label: '02', src: 'media/cocina4-cam03.webp', alt: 'Cocina Aurora — perspectiva hacia ventanas y comedor' },
      { label: '03', src: 'media/cocina4-cam04.webp', alt: 'Cocina Aurora — detalle de materiales y luz natural' }
    ]
  }
];

const ALL_INTERIOR_CAMS = SERIES.flatMap((s) =>
  s.cams.map((c) => ({
    seriesNum: s.num,
    seriesName: s.name,
    grade: s.grade,
    resolution: s.resolution,
    label: c.label,
    src: c.src,
    alt: c.alt
  }))
);

const PORTAL_BEATS = [
  {
    vtWord: 'NOKTAR',
    vtCode: '26',
    state: 'ÓRBITA LIBRE · 3 MÓDULOS',
    scrollLabel: 'SCROLL · ENFOCAR ESFERAS',
    copy: '<strong>NOKTAR LAB</strong> es un laboratorio de arquitectura, visualización CGI, simulaciones y sostenibilidad. Haz clic en una esfera o baja para traer cada módulo al frente.',
    primaryLabel: 'Entrar a Renders',
    primaryHref: 'renders.html',
    secondaryLabel: 'Proyectos',
    secondaryHref: 'proyectos.html',
    focusOrb: -1
  },
  {
    vtWord: 'RENDERS',
    vtCode: '01',
    state: 'ESFERA 01 · RENDERS CGI',
    scrollLabel: 'SCROLL · SIGUIENTE MÓDULO',
    copy: '<strong>Renders CGI 3:2</strong> — 4 series de interiores (12 cámaras) renderizadas en Blender Cycles y gradadas en sRGB con DaVinci Resolve.',
    primaryLabel: 'Abrir Renders',
    primaryHref: 'renders.html',
    secondaryLabel: 'Ver Simulaciones',
    secondaryHref: 'simulaciones.html',
    focusOrb: 0
  },
  {
    vtWord: 'SIMULAC',
    vtCode: '02',
    state: 'ESFERA 02 · SIMULACIONES',
    scrollLabel: 'SCROLL · SIGUIENTE MÓDULO',
    copy: '<strong>Simulaciones</strong> — geometría paramétrica en Rhino/Grasshopper, entornos WebGL en Three.js, física en Unreal Engine 5 y automatización BIM.',
    primaryLabel: 'Abrir Simulaciones',
    primaryHref: 'simulaciones.html',
    secondaryLabel: 'Ver Proyectos',
    secondaryHref: 'proyectos.html',
    focusOrb: 1
  },
  {
    vtWord: 'PROYECT',
    vtCode: '03',
    state: 'ESFERA 03 · PROYECTOS',
    scrollLabel: 'CLIC EN LA ESFERA PARA ENTRAR',
    copy: '<strong>Proyectos &amp; Sostenibilidad</strong> — tesis CITE Agroindustrial de Hidrógeno Verde en Chancay (landing 3D + libro técnico) y futuros desarrollos.',
    primaryLabel: 'Abrir Proyectos',
    primaryHref: 'proyectos.html',
    secondaryLabel: 'Abrir CITE H₂',
    secondaryHref: 'https://clinton7851.github.io/CITE/',
    secondaryExternal: true,
    focusOrb: 2
  }
];

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ── Topbar scroll state ──────────────────────────────────
const topbar = document.querySelector('.topbar');
if (topbar && !document.body.classList.contains('page-sub')) {
  const syncTopbar = () => topbar.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', syncTopbar, { passive: true });
  syncTopbar();
}

// ── Lenis smooth scroll ──────────────────────────────────
if (!reducedMotion && window.Lenis) {
  const lenis = new window.Lenis({ duration: 1.05, smoothWheel: true });
  const raf = (t) => {
    lenis.raf(t);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
}

// ── Copy email interaction ───────────────────────────────
const copyBtn = document.getElementById('copy-email');
copyBtn?.addEventListener('click', async () => {
  const email = copyBtn.dataset.email || '';
  const orig = copyBtn.textContent;
  try {
    await navigator.clipboard.writeText(email);
    copyBtn.textContent = 'Copiado';
    window.setTimeout(() => { copyBtn.textContent = orig; }, 1800);
  } catch {
    copyBtn.textContent = email;
  }
});

// ── Inline camera strips & filters (renders.html) ────────
document.querySelectorAll('.cam-thumb').forEach((btn) => {
  btn.addEventListener('click', () => {
    const sIdx = Number(btn.dataset.series);
    const cIdx = Number(btn.dataset.cam);
    const row = btn.closest('.series-row');
    const heroImg = row?.querySelector('.series-hero-img');
    const cam = SERIES[sIdx]?.cams[cIdx];
    if (!heroImg || !cam) return;
    heroImg.src = cam.src;
    heroImg.alt = cam.alt;
    row.querySelectorAll('.cam-thumb').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
  });
});

const filterButtons = [...document.querySelectorAll('.filter')];
const seriesRows = [...document.querySelectorAll('.series-row')];
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.filter;
    filterButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    seriesRows.forEach((row) => {
      const match = target === 'all' || row.dataset.cat === target;
      row.classList.toggle('is-hidden', !match);
    });
  });
});

// ── Lightbox 3:2 Camera Inspector (renders.html) ─────────
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  const lbImg = document.getElementById('lb-img');
  const lbNum = document.getElementById('lb-series-num');
  const lbName = document.getElementById('lb-series-name');
  const lbMeta = document.getElementById('lb-cam-meta');
  const lbStrip = document.getElementById('lb-strip');

  let lbItems = [];
  let lbIdx = 0;

  const renderLightbox = () => {
    const item = lbItems[lbIdx];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbNum.textContent = item.seriesNum;
    lbName.textContent = item.seriesName;
    const pos = String(lbIdx + 1).padStart(2, '0');
    const tot = String(lbItems.length).padStart(2, '0');
    lbMeta.textContent = `CAM ${pos} / ${tot} · ${item.resolution} · ${item.grade}`;

    lbStrip.innerHTML = '';
    lbItems.forEach((c, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = idx === lbIdx ? 'is-active' : '';
      b.setAttribute('aria-label', `${c.seriesName} cámara ${c.label}`);
      b.innerHTML = `<img src="${c.src}" alt="">`;
      b.addEventListener('click', () => {
        lbIdx = idx;
        renderLightbox();
      });
      lbStrip.appendChild(b);
    });
  };

  const openLightbox = (seriesIdx, camIdx = 0) => {
    const s = SERIES[seriesIdx];
    lbItems = s.cams.map((c) => ({
      seriesNum: s.num,
      seriesName: s.name,
      grade: s.grade,
      resolution: s.resolution,
      label: c.label,
      src: c.src,
      alt: c.alt
    }));
    lbIdx = camIdx;
    renderLightbox();
    if (typeof lightbox.showModal === 'function') lightbox.showModal();
  };

  document.getElementById('open-all-cams')?.addEventListener('click', () => {
    lbItems = ALL_INTERIOR_CAMS;
    lbIdx = 0;
    renderLightbox();
    if (typeof lightbox.showModal === 'function') lightbox.showModal();
  });

  document.querySelectorAll('[data-open-series]').forEach((el) => {
    el.addEventListener('click', () => {
      const sIdx = Number(el.dataset.openSeries);
      const activeThumb = el.closest('.series-row')?.querySelector('.cam-thumb.is-active');
      const cIdx = activeThumb ? Number(activeThumb.dataset.cam) : 0;
      openLightbox(sIdx, cIdx);
    });
  });

  document.getElementById('lb-close')?.addEventListener('click', () => lightbox.close());
  document.getElementById('lb-prev')?.addEventListener('click', () => {
    lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length;
    renderLightbox();
  });
  document.getElementById('lb-next')?.addEventListener('click', () => {
    lbIdx = (lbIdx + 1) % lbItems.length;
    renderLightbox();
  });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  window.addEventListener('keydown', (e) => {
    if (!lightbox.open) return;
    if (e.key === 'ArrowRight') {
      lbIdx = (lbIdx + 1) % lbItems.length;
      renderLightbox();
    } else if (e.key === 'ArrowLeft') {
      lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length;
      renderLightbox();
    }
  });
}

// ── Three.js Portal with Orbit + Scroll-to-Front Spheres (index.html only) ──
async function initOrbitalPortal() {
  const canvas = document.getElementById('insignia-canvas');
  if (!canvas) return;

  const [THREE, { RoomEnvironment }] = await Promise.all([
    import('three'),
    import('three/addons/environments/RoomEnvironment.js')
  ]);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch {
    return;
  }

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0.25, 8.2);
  camera.lookAt(0, 0, 0);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
  keyLight.position.set(5, 6, 4);
  const rimLight = new THREE.DirectionalLight(0xb8c8dc, 1.8);
  rimLight.position.set(-6, -2, -4);
  scene.add(keyLight, rimLight);

  const stageGroup = new THREE.Group();
  scene.add(stageGroup);

  const makeOrbitLine = (rx, rz, tiltX, tiltZ, opacity) => {
    const pts = [];
    for (let i = 0; i <= 144; i++) {
      const a = (i / 144) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * rx, 0, Math.sin(a) * rz));
    }
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color: 0xeceae4, transparent: true, opacity })
    );
    line.rotation.set(tiltX, 0, tiltZ);
    return line;
  };

  // Base ring for future Blender insignia sculpture
  const baseRing = makeOrbitLine(1.35, 0.52, 0.28, 0, 0.18);
  baseRing.position.y = -1.65;
  stageGroup.add(baseRing);

  const ORBIT_RX = 2.15;
  const ORBIT_RZ = 1.55;
  const orbitTrack = makeOrbitLine(ORBIT_RX, ORBIT_RZ, 0.32, -0.18, 0.22);
  stageGroup.add(orbitTrack);

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0x7a808a,
    metalness: 0.98,
    roughness: 0.08,
    envMapIntensity: 1.05
  });

  const ORB_DEFS = [
    { href: 'renders.html', radius: 0.42, angleOffset: 0.45, yAmp: 0.28 },
    { href: 'simulaciones.html', radius: 0.36, angleOffset: 2.55, yAmp: 0.36 },
    { href: 'proyectos.html', radius: 0.39, angleOffset: 4.65, yAmp: 0.24 }
  ];

  const orbMeshes = ORB_DEFS.map((def, idx) => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(def.radius, 48, 48), chromeMat.clone());
    mesh.userData = { idx, href: def.href };
    stageGroup.add(mesh);
    return mesh;
  });

  // HUD beat elements
  const portalTrack = document.getElementById('portal-track');
  const railBtns = [...document.querySelectorAll('#hud-rail button')];
  const vtWord = document.getElementById('vt-word');
  const vtCode = document.getElementById('vt-code');
  const hudState = document.getElementById('hud-state-line');
  const hudScrollLabel = document.getElementById('hud-scroll-label');
  const orbTags = [...document.querySelectorAll('.orb-tag')];

  let activeBeat = 0;

  const applyBeatUI = (beatIdx) => {
    if (beatIdx === activeBeat) return;
    activeBeat = beatIdx;
    const b = PORTAL_BEATS[beatIdx];
    if (vtWord) vtWord.textContent = b.vtWord;
    if (vtCode) vtCode.textContent = b.vtCode;
    if (hudState) hudState.textContent = b.state;
    if (hudScrollLabel) hudScrollLabel.textContent = b.scrollLabel;
    railBtns.forEach((btn, i) => {
      if (i === beatIdx) btn.setAttribute('aria-current', 'true');
      else btn.removeAttribute('aria-current');
    });
  };

  railBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const b = Number(btn.dataset.beat);
      if (!portalTrack) return;
      const maxScroll = Math.max(1, portalTrack.offsetHeight - window.innerHeight);
      const targets = [0, 0.34, 0.66, 0.96];
      window.scrollTo({ top: maxScroll * targets[b], behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  });

  const readScrollBeat = () => {
    if (!portalTrack || window.innerWidth <= 980) return 0;
    const maxScroll = Math.max(1, portalTrack.offsetHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    if (p < 0.18) return 0;
    if (p < 0.50) return 1;
    if (p < 0.80) return 2;
    return 3;
  };

  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2(-9, -9);
  let hoveredIdx = -1;
  let tagHoveredIdx = -1;

  orbTags.forEach((tag) => {
    const idx = Number(tag.dataset.orb);
    tag.addEventListener('mouseenter', () => { tagHoveredIdx = idx; });
    tag.addEventListener('mouseleave', () => { tagHoveredIdx = -1; });
  });

  let targetX = 0;
  let targetY = 0;
  let canvasRect = canvas.getBoundingClientRect();

  window.addEventListener('pointermove', (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 0.24;
    targetY = (e.clientY / window.innerHeight - 0.5) * 0.18;
    pointerNDC.x = ((e.clientX - canvasRect.left) / canvasRect.width) * 2 - 1;
    pointerNDC.y = -((e.clientY - canvasRect.top) / canvasRect.height) * 2 + 1;
  }, { passive: true });

  canvas.addEventListener('click', () => {
    if (hoveredIdx < 0) return;
    const href = ORB_DEFS[hoveredIdx]?.href;
    if (href) window.location.href = href;
  });

  const resize = () => {
    canvasRect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(1, canvasRect.width);
    const h = Math.max(1, canvasRect.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const projVec = new THREE.Vector3();
  const targetPos = new THREE.Vector3();
  const euler = new THREE.Euler(0.32, 0, -0.18);
  let orbitPhase = 0;

  const updateOrbs = (phase, beatIdx, instant = false) => {
    const focusedOrb = PORTAL_BEATS[beatIdx].focusOrb;
    const scaleFactor = canvasRect.width < 680 ? 0.68 : 1;
    const lerpRate = instant ? 1 : 0.085;

    orbMeshes.forEach((mesh, i) => {
      const def = ORB_DEFS[i];
      const a = phase + def.angleOffset;

      if (focusedOrb === i) {
        // Bring focused sphere forward to front-center of screen
        targetPos.set(0, 0.08, 3.05);
      } else if (focusedOrb >= 0) {
        // Push non-focused spheres gracefully back on the orbital track
        const side = i < focusedOrb ? -1 : 1;
        targetPos.set(
          Math.cos(a) * ORBIT_RX * 1.05 * scaleFactor + side * 0.35,
          Math.sin(a * 1.5) * def.yAmp * scaleFactor + 0.15,
          Math.sin(a) * ORBIT_RZ * 0.65 - 1.65
        );
      } else {
        // Free orbit around open center
        targetPos.set(
          Math.cos(a) * ORBIT_RX * scaleFactor,
          Math.sin(a * 1.5) * def.yAmp * scaleFactor,
          Math.sin(a) * ORBIT_RZ * scaleFactor
        ).applyEuler(euler);
      }

      mesh.position.lerp(targetPos, lerpRate);

      const isHovered = i === hoveredIdx || i === tagHoveredIdx;
      const isFocused = focusedOrb === i;
      const desiredScale = (isFocused ? 1.48 : isHovered ? 1.16 : focusedOrb >= 0 ? 0.82 : 1) * (canvasRect.width < 680 ? 0.72 : 1);
      mesh.scale.lerp(new THREE.Vector3(desiredScale, desiredScale, desiredScale), lerpRate);
      mesh.material.roughness = (isFocused || isHovered) ? 0.03 : 0.08;

      const tag = orbTags[i];
      if (tag) {
        mesh.getWorldPosition(projVec);
        projVec.y -= def.radius * mesh.scale.x + (isFocused ? 0.32 : 0.24);
        projVec.project(camera);
        const x = (projVec.x * 0.5 + 0.5) * canvasRect.width;
        const y = (-projVec.y * 0.5 + 0.5) * canvasRect.height;
        tag.style.left = `${x.toFixed(1)}px`;
        tag.style.top = `${y.toFixed(1)}px`;
        tag.classList.toggle('is-active', isHovered || isFocused);
        tag.style.zIndex = isFocused ? '8' : projVec.z < 0.9 ? '7' : '5';
        tag.style.opacity = (focusedOrb >= 0 && !isFocused) ? '0.42' : projVec.z > 0.985 ? '0.68' : '1';
      }
    });
  };

  if (reducedMotion) {
    updateOrbs(0.2, 0, true);
    renderer.render(scene, camera);
    return;
  }

  const clock = new THREE.Clock();
  const animate = () => {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);

    const beat = readScrollBeat();
    applyBeatUI(beat);

    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(orbMeshes, false);
    hoveredIdx = hits.length ? hits[0].object.userData.idx : -1;
    canvas.classList.toggle('is-hovering', hoveredIdx >= 0);

    const speed = (hoveredIdx >= 0 || tagHoveredIdx >= 0) ? 0.03 : beat > 0 ? 0.14 : 0.22;
    orbitPhase += dt * speed;

    stageGroup.rotation.y += (targetX - stageGroup.rotation.y) * 0.04;
    stageGroup.rotation.x += (targetY - stageGroup.rotation.x) * 0.04;

    updateOrbs(orbitPhase, beat, false);
    renderer.render(scene, camera);
  };
  animate();
}

initOrbitalPortal();

// ── Restrained GSAP ScrollTrigger on subpages ────────────
if (!reducedMotion && window.gsap && window.ScrollTrigger && document.body.classList.contains('page-sub')) {
  window.gsap.registerPlugin(window.ScrollTrigger);
  window.gsap.utils.toArray('.series-row, .thesis-grid, .ledger-row').forEach((el) => {
    window.gsap.from(el, {
      y: 20,
      duration: 0.65,
      ease: 'expo.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        once: true
      }
    });
  });
}
