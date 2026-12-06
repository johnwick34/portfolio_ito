/* ======================================================
   AMBIENT BACKGROUND SCENES
   Lightweight, non-interactive Three.js canvases that sit behind
   the "What I Build" and "Research" sections for extra depth.
   Purely decorative — low particle counts, auto-rotating only.
   ====================================================== */
(function () {
  if (!window.THREE) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function makeRenderer(canvas) {
    if (!canvas) return null;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    return renderer;
  }

  function fitCamera(camera, el) {
    camera.aspect = el.clientWidth / el.clientHeight;
    camera.updateProjectionMatrix();
  }


  // Sections grow after main.js renders their cards, so a one-off size() left the canvases too short.
  // Also: only render while the section is on screen (saves battery on phones).
  function watch(section, size) {
    const state = { on: true };
    if ('ResizeObserver' in window) new ResizeObserver(size).observe(section);
    if ('IntersectionObserver' in window) new IntersectionObserver((e) => { state.on = e[0].isIntersecting; }).observe(section);
    return state;
  }

  /* ---- Scene 1: floating geometric cluster behind "What I Build" ---- */
  (function workScene() {
    const canvas = document.getElementById('work-canvas');
    if (!canvas) return;
    const section = canvas.closest('section');
    const renderer = makeRenderer(canvas);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 9;

    function size() {
      renderer.setSize(section.clientWidth, section.clientHeight);
      fitCamera(camera, section);
    }

    const shapes = [];
    const geos = [new THREE.IcosahedronGeometry(0.5, 0), new THREE.BoxGeometry(0.7, 0.7, 0.7), new THREE.TetrahedronGeometry(0.6)];
    const mat = new THREE.MeshBasicMaterial({ color: 0xff6b00, wireframe: true, transparent: true, opacity: 0.5 });
    for (let i = 0; i < 9; i++) {
      const geo = geos[i % geos.length];
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set((Math.random() - 0.5) * 11, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 6);
      mesh.userData = { spin: 0.002 + Math.random() * 0.004, driftY: 0.15 + Math.random() * 0.2, phase: Math.random() * Math.PI * 2, baseY: mesh.position.y };
      scene.add(mesh);
      shapes.push(mesh);
    }

    size();
    window.addEventListener('resize', size);
    const vis = watch(section, size);

    let t = 0;
    function animate() {
      requestAnimationFrame(animate);
      if (!vis.on || document.hidden) return;
      if (!reduced) {
        t += 0.01;
        shapes.forEach((m) => {
          m.rotation.x += m.userData.spin;
          m.rotation.y += m.userData.spin * 1.3;
          m.position.y = m.userData.baseY + Math.sin(t + m.userData.phase) * m.userData.driftY;
        });
      }
      renderer.render(scene, camera);
    }
    function applyTheme() { mat.color.setHex(themeColors().primary); }
    applyTheme();
    window.addEventListener('themechange', applyTheme);
    animate();
  })();

  /* ---- Scene 2: drifting particle network behind "Research" ---- */
  (function researchScene() {
    const canvas = document.getElementById('research-canvas');
    if (!canvas) return;
    if (typeof SHOW_RESEARCH !== 'undefined' && !SHOW_RESEARCH) return; // section is hidden; don't run a WebGL scene for it
    const section = canvas.closest('section');
    const renderer = makeRenderer(canvas);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 11;

    function size() {
      renderer.setSize(section.clientWidth, section.clientHeight);
      fitCamera(camera, section);
    }

    const N = 34;
    const nodes = [];
    for (let i = 0; i < N; i++) {
      nodes.push({
        pos: new THREE.Vector3((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 6),
        vel: new THREE.Vector3((Math.random() - 0.5) * 0.01, (Math.random() - 0.5) * 0.01, (Math.random() - 0.5) * 0.005)
      });
    }

    const pointsGeo = new THREE.BufferGeometry();
    const pointsPos = new Float32Array(N * 3);
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(pointsPos, 3));
    const points = new THREE.Points(pointsGeo, new THREE.PointsMaterial({ color: 0xff8c32, size: 0.08, transparent: true, opacity: 0.8 }));
    scene.add(points);

    const lineMat = new THREE.LineBasicMaterial({ color: 0xff6b00, transparent: true, opacity: 0.18 });
    let lines = new THREE.LineSegments(new THREE.BufferGeometry(), lineMat);
    scene.add(lines);

    const LINK_DIST = 3.2;

    function updateGeometry() {
      for (let i = 0; i < N; i++) {
        pointsPos[i * 3] = nodes[i].pos.x;
        pointsPos[i * 3 + 1] = nodes[i].pos.y;
        pointsPos[i * 3 + 2] = nodes[i].pos.z;
      }
      pointsGeo.attributes.position.needsUpdate = true;

      const segs = [];
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const d = nodes[i].pos.distanceTo(nodes[j].pos);
          if (d < LINK_DIST) {
            segs.push(nodes[i].pos.x, nodes[i].pos.y, nodes[i].pos.z, nodes[j].pos.x, nodes[j].pos.y, nodes[j].pos.z);
          }
        }
      }
      lines.geometry.dispose();
      lines.geometry = new THREE.BufferGeometry();
      lines.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(segs), 3));
    }

    size();
    window.addEventListener('resize', size);
    const vis = watch(section, size);
    updateGeometry();

    function animate() {
      requestAnimationFrame(animate);
      if (!vis.on || document.hidden) return;
      if (!reduced) {
        nodes.forEach((n) => {
          n.pos.add(n.vel);
          if (Math.abs(n.pos.x) > 8) n.vel.x *= -1;
          if (Math.abs(n.pos.y) > 4.5) n.vel.y *= -1;
          if (Math.abs(n.pos.z) > 3) n.vel.z *= -1;
        });
        updateGeometry();
      }
      renderer.render(scene, camera);
    }
    function applyTheme() { const c = themeColors(); points.material.color.setHex(c.secondary); lineMat.color.setHex(c.primary); }
    applyTheme();
    window.addEventListener('themechange', applyTheme);
    animate();
  })();

  /* ---- Scene 3: orbiting role-icon shapes behind "How I Work in the Real World" ---- */
  (function expScene() {
    const canvas = document.getElementById('exp-canvas');
    if (!canvas) return;
    const section = canvas.closest('section');
    const renderer = makeRenderer(canvas);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 10;

    function size() {
      renderer.setSize(section.clientWidth, section.clientHeight);
      fitCamera(camera, section);
    }

    const geos = [
      new THREE.TorusGeometry(0.4, 0.12, 8, 20),   // network
      new THREE.BoxGeometry(0.6, 0.9, 0.6),         // server
      new THREE.OctahedronGeometry(0.5),            // security
      new THREE.ConeGeometry(0.45, 0.8, 4)          // support/other
    ];
    const mat = new THREE.MeshBasicMaterial({ color: 0xff8c32, wireframe: true, transparent: true, opacity: 0.4 });
    const shapes = [];
    for (let i = 0; i < 8; i++) {
      const mesh = new THREE.Mesh(geos[i % geos.length], mat);
      mesh.position.set((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 5);
      mesh.userData = { spin: 0.0015 + Math.random() * 0.003, phase: Math.random() * Math.PI * 2, baseY: mesh.position.y, amp: 0.2 + Math.random() * 0.2 };
      scene.add(mesh);
      shapes.push(mesh);
    }

    size();
    window.addEventListener('resize', size);
    const vis = watch(section, size);
    let t = 0;
    function animate() {
      requestAnimationFrame(animate);
      if (!vis.on || document.hidden) return;
      if (!reduced) {
        t += 0.01;
        shapes.forEach((m) => {
          m.rotation.x += m.userData.spin;
          m.rotation.y += m.userData.spin * 1.2;
          m.position.y = m.userData.baseY + Math.sin(t + m.userData.phase) * m.userData.amp;
        });
      }
      renderer.render(scene, camera);
    }
    function applyTheme() { mat.color.setHex(themeColors().secondary); }
    applyTheme();
    window.addEventListener('themechange', applyTheme);
    animate();
  })();

  /* ---- Scene 4: slow orange/white particle drift behind Contact ---- */
  (function contactScene() {
    const canvas = document.getElementById('contact-canvas');
    if (!canvas) return;
    const section = canvas.closest('section');
    const renderer = makeRenderer(canvas);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 10;

    function size() {
      renderer.setSize(section.clientWidth, section.clientHeight);
      fitCamera(camera, section);
    }

    const N = 70;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const points = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.05, transparent: true, opacity: 0.55 }));
    scene.add(points);

    size();
    window.addEventListener('resize', size);
    const vis = watch(section, size);
    function animate() {
      requestAnimationFrame(animate);
      if (!vis.on || document.hidden) return;
      if (!reduced) { points.rotation.y += 0.0008; points.rotation.x += 0.0003; }
      renderer.render(scene, camera);
    }
    animate();
  })();
})();
