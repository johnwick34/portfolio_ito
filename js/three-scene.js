/* ======================================================
   THREE.JS HERO SCENE
   A lit, layered composite object (core + shell + orbit ring +
   orbiting, clickable social-media icons + particle field) that responds to the
   cursor and gently self-rotates. Respects prefers-reduced-motion.
   ====================================================== */
(function () {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wrap = document.querySelector('.hero-canvas-wrap');
  if (!window.THREE || !wrap) return;

  const canvas = document.getElementById('hero-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, wrap.clientWidth / wrap.clientHeight, 0.1, 100);
  camera.position.set(0, 0, 7);

  function size() {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(wrap.clientWidth, wrap.clientHeight);
    camera.aspect = wrap.clientWidth / wrap.clientHeight;
    camera.position.z = Math.max(7, 7.5 / camera.aspect);
    camera.updateProjectionMatrix();
  }
  size();
  window.addEventListener('resize', size);

  // Lighting — gives the lit core real depth instead of flat wireframe
  scene.add(new THREE.AmbientLight(0xffffff, 0.5));
  const key = new THREE.PointLight(0xff6b00, 2.4, 20);
  key.position.set(4, 3, 5);
  scene.add(key);
  const rim = new THREE.PointLight(0xff8c32, 1.4, 20);
  rim.position.set(-4, -2, 3);
  scene.add(rim);

  const group = new THREE.Group();

  // Lit solid core
  const coreGeo = new THREE.IcosahedronGeometry(1.5, 1);
  const coreMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.3, roughness: 0.25, emissive: 0xff6b00, emissiveIntensity: 0.12 });
  const core = new THREE.Mesh(coreGeo, coreMat);
  group.add(core);

  // Wireframe shell, slightly offset rotation for depth
  const shellGeo = new THREE.IcosahedronGeometry(1.95, 1);
  const shellMat = new THREE.MeshBasicMaterial({ color: 0xff6b00, wireframe: true, transparent: true, opacity: 0.55 });
  const shell = new THREE.Mesh(shellGeo, shellMat);
  group.add(shell);

  // Outer orbit ring
  const ringGeo = new THREE.TorusGeometry(2.8, 0.015, 8, 100);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xff8c32, transparent: true, opacity: 0.5 });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2.4;
  group.add(ring);

  const ring2 = ring.clone();
  ring2.rotation.x = -Math.PI / 3;
  ring2.rotation.y = Math.PI / 5;
  ring2.material = ringMat.clone();
  ring2.material.opacity = 0.3;
  group.add(ring2);

  // Orbiting social-media icons (replace the old blocks). Each is a sprite with an icon texture;
  // clicking one opens that account. Entries still set to "#" in SOCIALS are shown but inert.
  const symbols = new THREE.Group();
  const socials = (typeof SOCIALS !== 'undefined' && typeof ICONS !== 'undefined') ? SOCIALS : [];
  const iconSprites = [];

  const iconRedraws = [];
  function makeIconTexture(svgMarkup) {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const ctx = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c);
    let img = null;
    function draw() {
      const th = themeColors();
      const g = ctx.createLinearGradient(0, 0, 128, 128);
      g.addColorStop(0, th.css1); g.addColorStop(1, th.css2);
      ctx.clearRect(0, 0, 128, 128);
      ctx.beginPath(); ctx.arc(64, 64, 60, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
      ctx.lineWidth = 4; ctx.strokeStyle = '#ffffff'; ctx.stroke();
      if (img) ctx.drawImage(img, 32, 32, 64, 64);
      tex.needsUpdate = true;
    }
    iconRedraws.push(draw);
    draw();
    const svg = svgMarkup.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" ').replace(/currentColor/g, '#ffffff');
    const loaded = new Image();
    loaded.onload = () => { img = loaded; draw(); };
    loaded.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    return tex;
  }

  socials.forEach((s, i) => {
    const mat = new THREE.SpriteMaterial({ map: makeIconTexture(ICONS[s.icon] || ''), transparent: true, depthWrite: false });
    const sprite = new THREE.Sprite(mat);
    const base = 0.56;
    sprite.scale.set(base, base, 1);
    sprite.userData = {
      social: s, base,
      angle: (i / socials.length) * Math.PI * 2,
      radius: 2.4 + (i % 2) * 0.15,
      speed: 0.15 + (i % 3) * 0.04,
      y: ((i % 3) - 1) * 0.8
    };
    symbols.add(sprite);
    iconSprites.push(sprite);
  });
  group.add(symbols);

  // Particle field
  const pGeo = new THREE.BufferGeometry();
  const N = 160, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 9;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 9;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 9;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xe95400, size: 0.035, transparent: true, opacity: 0.65 }));

  scene.add(group);
  scene.add(particles);

  // Follow the page theme (default orange / neon blue)
  function applyTheme() {
    const c = themeColors();
    key.color.setHex(c.primary);
    rim.color.setHex(c.secondary);
    coreMat.emissive.setHex(c.primary);
    shellMat.color.setHex(c.primary);
    ringMat.color.setHex(c.secondary);
    ring2.material.color.setHex(c.secondary);
    particles.material.color.setHex(c.deep);
    iconRedraws.forEach((f) => f());
  }
  applyTheme();
  window.addEventListener('themechange', applyTheme);

  // Only render while the hero is on screen (saves battery on phones)
  let visible = true;
  if ('IntersectionObserver' in window) new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(wrap);

  let mx = 0, my = 0;
  const headshotFrame = document.getElementById('headshotFrame');
  wrap.addEventListener('mousemove', (e) => {
    const r = wrap.getBoundingClientRect();
    mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    my = ((e.clientY - r.top) / r.height - 0.5) * 2;
    if (headshotFrame && !reduced) {
      headshotFrame.style.transform = `translate(-50%,-50%) rotateY(${mx * 8}deg) rotateX(${-my * 8}deg)`;
    }
  });

  // Raycast against the icons for hover + click (ignore clicks that land on the headshot)
  const raycaster = new THREE.Raycaster();
  raycaster.camera = camera;
  const ndc = new THREE.Vector2();
  let hovered = null;
  function pick(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects(iconSprites, false)[0];
    return hit ? hit.object : null;
  }
  function overHeadshot(e) { return !!(e.target.closest && e.target.closest('.headshot-frame')); }
  wrap.addEventListener('mousemove', (e) => {
    hovered = overHeadshot(e) ? null : pick(e);
    canvas.classList.toggle('hover-social', !!hovered && hovered.userData.social.url !== '#');
    canvas.title = hovered ? hovered.userData.social.name : '';
  });
  wrap.addEventListener('mouseleave', () => {
    hovered = null; mx = 0; my = 0;
    canvas.classList.remove('hover-social'); canvas.title = '';
    if (headshotFrame) headshotFrame.style.transform = '';
  });
  wrap.addEventListener('click', (e) => {
    if (overHeadshot(e)) return;
    const s = pick(e);
    if (s && s.userData.social.url && s.userData.social.url !== '#') window.open(s.userData.social.url, '_blank', 'noopener');
  });

  function placeIcons(time) {
    iconSprites.forEach((sp) => {
      const d = sp.userData;
      const a = d.angle + time * d.speed;
      sp.position.set(Math.cos(a) * d.radius, d.y + Math.sin(time + d.angle) * 0.3, Math.sin(a) * d.radius);
    });
  }
  placeIcons(0); // so icons sit on their orbit even with reduced motion

  let t = 0, spinY = 0, spinX = 0, tiltX = 0, tiltY = 0;
  function animate() {
    requestAnimationFrame(animate);
    if (!visible || document.hidden) return;
    if (!reduced) {
      t += 0.01;
      spinY += 0.0032;
      spinX += 0.0011;
      shell.rotation.y -= 0.002;
      ring.rotation.z += 0.002;
      ring2.rotation.z -= 0.0015;
      particles.rotation.y += 0.0006;
      placeIcons(t);
    }
    iconSprites.forEach((sp) => {
      const target = sp === hovered ? sp.userData.base * 1.35 : sp.userData.base;
      sp.scale.x += (target - sp.scale.x) * 0.15;
      sp.scale.y = sp.scale.x;
    });
    tiltY += (mx * 0.4 - tiltY) * 0.04;
    tiltX += (my * 0.3 - tiltX) * 0.04;
    group.rotation.y = spinY + tiltY;
    group.rotation.x = Math.sin(spinX * 4) * 0.12 + tiltX;
    renderer.render(scene, camera);
  }
  animate();
})();
