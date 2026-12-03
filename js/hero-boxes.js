/* =========================================================
   Home page, first screen: live, interactive version of the
   TouchDesigner piece "Assignment 02.6" (images/Assignment 02.6.toe),
   the work "Shift + T".

   The look follows the rendered piece: a city of towers seen from the front-left
   and a little above. Each tower is a tall core with floor slabs stacked up it,
   some slabs doubled with thin plates; white tops, black fronts, grainy grey
   left sides, hard contrast.
   Kept from the TouchDesigner network:
   - every box has a "turn group" (noise rounded to -0.13 or 0.87, limit1), and the
     mouse x turns the boxes (math4: × mouse, → 0…90°), so moving the mouse /
     finger left and right twists the city;
   - grain on top (noise5 → level2) and a strong black / white level (level1);
   - each click (or tap) steps through the views of the Shift + T video:
     single view → 2 × 2 → 4 × 4 → back to the single view.

   If WebGL or Three.js can't load, the background video stays as before.
   ========================================================= */
(function heroBoxes() {
  const hero = document.querySelector(".hero");
  const video = hero && hero.querySelector(".hero-bg");
  if (!hero || typeof THREE === "undefined") return;   // keep the video

  // --- renderer -----------------------------------------------------------
  const canvas = document.createElement("canvas");
  canvas.className = "hero-bg hero-canvas";
  canvas.setAttribute("aria-hidden", "true");
  let renderer;
  try {
    // no antialias here: the city is drawn into a texture first, which is smoothed itself (see "target")
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  } catch (e) {
    return;                                            // no WebGL: keep the video
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x000000, 1);

  // seeded random, so the city is the same on every visit
  let seed = 20260206;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const between = (a, b) => a + (b - a) * rand();
  const group = () => (rand() < 0.6 ? -0.13 : 0.87);   // limit1: turn group

  // --- the city -------------------------------------------------------------
  // A grid of towers. Each tower: one tall core + floor slabs every ~1.6 units,
  // some slabs with thin plates on top or underneath.
  const COLS = 20, ROWS = 12, GAP = 2.4, BOTTOM = -16;
  const base = [];
  const add = (x, y, z, w, h, d, turn, q) =>
    base.push({ pos: new THREE.Vector3(x, y, z), scale: new THREE.Vector3(w, h, d), turn, q });

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const x = (c - (COLS - 1) / 2) * GAP + between(-0.25, 0.25);
      const z = 4 - r * GAP + between(-0.25, 0.25);   // rows going away from the camera
      const q = group();
      const TOP = between(15, 19);                     // towers rise above the top of the view
      // floors
      let roof = BOTTOM;
      // cascade: going down, every box sticks out further toward the viewer than the one above,
      // all the way down the tower, so each white top shows as a ledge in front of the box above
      const STEP = 1.3;                                 // how far each lower box sticks out (bigger = flatter, less steep stairs)
      // one size + one angle per tower, so its boxes line up like a staircase
      const TW = between(1.7, 2.1), TD = between(2.0, 2.4), TURN = between(-4, 4);
      for (let y = BOTTOM + between(0, 1); y < TOP; ) {
        const w = TW * between(0.97, 1.03), d = TD * between(0.97, 1.03), h = between(2.25, 3.6);   // h = how tall each floor box is
        const s = y / 3.2;                             // ≈ floor number counted from height 0 (lower → negative)
        const fx = x, fz = z - s * STEP;
        // each step = two boxes: a lower block + an upper block that twists the OPPOSITE way
        // when the mouse moves, so the two parts of the step turn against each other
        const hA = h * between(0.6, 0.75);              // lower block
        const bStart = h * between(0.35, 0.45);         // upper block starts INSIDE the lower one → they overlap
        const hB = h - bStart;
        const qB = q > 0.5 ? -0.87 : 0.87;             // opposite twist group to the lower block
        add(fx, y + hA / 2, fz, w, hA, d, TURN, q);
        add(fx + between(-0.2, 0.2), y + bStart + hB / 2, fz + between(0.1, 0.3),
            w * between(1.02, 1.12), hB, d * between(0.9, 1.0), TURN, qB);
        roof = y + h;
        y += h - between(0.15, 0.35);                   // next box overlaps into this one (no gap)
      }
      // (no straight shaft through the floors any more: the cascading floors lean away from it,
      // so it would poke out; these calls only keep the same random layout as before)
      for (let k = 0; k < 5; k++) rand();
    }
  }
  const N = base.length;
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const mat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const mesh = new THREE.InstancedMesh(geo, mat, N);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x000000, 36, 65);         // far towers sink into black
  scene.add(mesh);
  // Light from above and from the left, nothing from the front:
  // tops white, left sides light grey, fronts black.
  const sun = new THREE.DirectionalLight(0xffffff, 1.0);
  sun.position.set(-0.5, 1, -0.7);
  scene.add(sun);

  // From the front-left, a little above, looking into the city.
  // camera at the upper left of the city: ~28° down, ~15° from the left
  // near = 2 (not 0.1): the nearest box is ~8 away, and a near plane this close keeps the depth
  // sharp enough that overlapping boxes don't flicker into a zigzag ("z-fighting") on their edges
  const camera = new THREE.PerspectiveCamera(26, 16 / 9, 2, 100);
  camera.position.set(0.1, 12, 18.8);         // moved left (x 3.1 → 0.1)
  camera.lookAt(7.8, -2.75, -1);           // aim moved down by the same amount, so the angle stays the same

  // Boxes are placed once. The twist (math4: turn group × mouse x, 0…90°) is done on the
  // graphics card, so each frame only one number (uMouse) changes: smooth even on phones.
  const m4 = new THREE.Matrix4(), quat = new THREE.Quaternion(), yAxis = new THREE.Vector3(0, 1, 0);
  const groups = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const b = base[i];
    quat.setFromAxisAngle(yAxis, THREE.MathUtils.degToRad(b.turn));
    m4.compose(b.pos, quat, b.scale);
    mesh.setMatrixAt(i, m4);
    groups[i] = b.q;
  }
  geo.setAttribute("aGroup", new THREE.InstancedBufferAttribute(groups, 1));
  mesh.frustumCulled = false;                           // the city is always on screen
  const uMouse = { value: 0 };
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uMouse = uMouse;
    shader.vertexShader = shader.vertexShader
      .replace("void main() {", `attribute float aGroup; uniform float uMouse;
        mat3 rotY(float a){ float c = cos(a), s = sin(a); return mat3(c, 0., -s, 0., 1., 0., s, 0., c); }
        void main() {
          mat3 rTw = rotY(radians(90.0 * aGroup * uMouse));`)
      .replace("#include <defaultnormal_vertex>", `
          mat3 mI = mat3(instanceMatrix);
          vec3 transformedNormal = objectNormal / vec3(dot(mI[0], mI[0]), dot(mI[1], mI[1]), dot(mI[2], mI[2]));
          transformedNormal = normalMatrix * (rTw * (mI * transformedNormal));`)
      .replace("#include <project_vertex>", `
          vec4 wp = instanceMatrix * vec4(transformed, 1.0);
          wp.xyz = instanceMatrix[3].xyz + rTw * (wp.xyz - instanceMatrix[3].xyz);
          vec4 mvPosition = modelViewMatrix * wp;
          gl_Position = projectionMatrix * mvPosition;`);
  };
  function placeBoxes(mouseX) { uMouse.value = mouseX; }

  // --- post: multiple view tiles, grain, hard black / white levels -------------
  // Smooth edges (no zigzag "stairs" on the slanted box edges): the city is drawn into this
  // picture with 4× multisampling where the browser supports it (WebGL2); otherwise the
  // picture is drawn at 2× size and shrunk, which smooths the edges the same way.
  const MSAA = renderer.capabilities.isWebGL2 && THREE.WebGLMultisampleRenderTarget;
  const SS = MSAA ? 1 : 2;                              // extra size for the fallback
  const target = MSAA
    ? new THREE.WebGLMultisampleRenderTarget(16, 16)
    : new THREE.WebGLRenderTarget(16, 16);
  if (MSAA) target.samples = 4;
  const post = new THREE.ShaderMaterial({
    uniforms: { tScene: { value: target.texture }, tiles: { value: 1 } },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
    fragmentShader: `
      uniform sampler2D tScene; uniform float tiles; varying vec2 vUv;
      float rnd(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec2 uv = fract(vUv * tiles);                       // 1 = single view, 2 = 2 x 2, 4 = 4 x 4
        float l = dot(texture2D(tScene, uv).rgb, vec3(0.299, 0.587, 0.114)) * 1.12;
        float g = rnd(gl_FragCoord.xy) - 0.5;
        l += g * (0.06 + 0.8 * l * (1.0 - l));             // grain, strongest on the grey sides
        l = smoothstep(0.1, 0.8, l);                       // hard contrast: white tops, black fronts
        gl_FragColor = vec4(vec3(l), 1.0);
      }`,
    depthTest: false, depthWrite: false,
  });
  const postScene = new THREE.Scene();
  postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post));
  const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  // --- sizing: fill the screen (like object-fit: cover) -----------------------
  function resize() {
    const w = hero.clientWidth, h = hero.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    const pr = renderer.getPixelRatio();
    target.setSize(Math.round(w * pr * SS), Math.round(h * pr * SS));
    camera.aspect = w / h;
    // wide screens: same view across; tall screens (phones): same height, sides cropped
    const vFov169 = 26, hFov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(vFov169) / 2) * (16 / 9));
    camera.fov = camera.aspect >= 16 / 9
      ? THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(hFov / 2) / camera.aspect))
      : vFov169;
    camera.updateProjectionMatrix();
  }

  // --- mouse / finger x → twist (mousein1 tx, -1 left … 1 right) ---------------
  // Mouse: anywhere on the page. Touch screens: a finger sliding left / right on this
  // first screen (sliding up / down just scrolls the page, see .hero touch-action in style.css).
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let targetX = 0, mouseX = 0, touched = false;
  const follow = (e) => {
    if (e.pointerType === "touch" && !hero.contains(e.target)) return;
    touched = true;
    targetX = (e.clientX / window.innerWidth) * 2 - 1;
  };
  window.addEventListener("pointermove", follow, { passive: true });
  window.addEventListener("pointerdown", follow, { passive: true });

  // --- each click / tap: single view → 2 × 2 → 4 × 4 → single view … -------------
  // (a slide is not a tap: it must start and end in about the same place)
  let down = null;
  hero.style.cursor = "pointer";
  hero.addEventListener("pointerdown", (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  hero.addEventListener("pointerup", (e) => {
    if (!down || e.button > 0) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    const quick = performance.now() - down.t < 500;
    down = null;
    if (moved > 10 || !quick) return;
    const t = post.uniforms.tiles.value;
    post.uniforms.tiles.value = t === 1 ? 2 : t === 2 ? 4 : 1;
    start();
  });

  // --- loop: only while the first screen is on view ---------------------------
  let visible = true, running = false, last = 0, drawn = null;
  const touchScreen = window.matchMedia("(hover: none)").matches;
  let lastScroll = -1e9;
  if (touchScreen) window.addEventListener("scroll", () => { lastScroll = performance.now(); }, { passive: true });
  function frame(t) {
    running = false;
    if (!visible || document.hidden) return;
    // phones: while the page is being scrolled, don't redraw the city (the screen is fading out anyway),
    // so the phone can spend its effort on scrolling smoothly; it carries on as soon as scrolling stops
    if (touchScreen && performance.now() - lastScroll < 120) { last = t; start(); return; }
    const dt = Math.min(0.1, (t - last) / 1000 || 0.016);
    last = t;
    // before any mouse movement (and on touch screens), drift slowly on its own
    if (!touched && !reduceMotion) targetX = 0.35 * Math.sin(t / 4000);
    mouseX += (targetX - mouseX) * Math.min(1, dt * 4);       // smooth, like a lag CHOP
    // nothing moved since the last frame: don't redraw (saves battery / keeps scrolling smooth)
    const state = mouseX.toFixed(4) + "|" + post.uniforms.tiles.value + "|" + target.width;
    if (state === drawn) { start(); return; }
    drawn = state;
    placeBoxes(mouseX);
    renderer.setRenderTarget(target);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    renderer.render(postScene, postCam);
    start();
  }
  function start() {
    if (running) return;
    running = true;
    requestAnimationFrame(frame);
  }

  // swap the video for the live scene
  resize();
  placeBoxes(0);
  hero.insertBefore(canvas, hero.firstChild);
  hero.classList.add("has-canvas");
  if (video) { video.pause(); video.remove(); }
  window.addEventListener("resize", resize);
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
  }).observe(hero);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) start(); });
  start();
})();
