// The hero: three glass objects in a dim room. Loads after first paint; the SVG poster stays if it cannot run.
type Nav = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

function capable(): boolean {
  const n = navigator as Nav;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (n.connection?.saveData) return false;
  if ((n.deviceMemory ?? 8) < 4 || (n.hardwareConcurrency ?? 8) < 4) return false;
  return true;
}

export function mount(host: HTMLElement) {
  if (!capable() || host.querySelector('canvas')) return;
  const small = innerWidth < 760;
  const start = () => {
    if (!host.isConnected || host.querySelector('canvas')) return;
    const run = () => build(host, small).catch(() => { /* the poster stays */ });
    if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 1500 });
    else setTimeout(run, 300);
  };
  if (small) {
    // Phones: wait for the first touch, so reading never competes with 3D.
    const events = ['pointerdown', 'touchstart'] as const;
    const go = () => { events.forEach((n) => removeEventListener(n, go)); start(); };
    events.forEach((n) => addEventListener(n, go, { passive: true }));
  } else if (document.readyState === 'complete') start();
  else addEventListener('load', start, { once: true });
}

async function build(host: HTMLElement, small: boolean) {
  const THREE = await import('./three-lite');
  if (!host.isConnected) return;
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !small, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1 : 1.75));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  camera.position.set(0, 0.5, 11);

  const glass = (color: string, strength: number, side: typeof THREE.FrontSide | typeof THREE.BackSide) => new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side,
    blending: THREE.AdditiveBlending,
    uniforms: { tint: { value: new THREE.Color(color) }, strength: { value: strength } },
    vertexShader: `
      varying vec3 vN; varying vec3 vV; varying vec3 vW;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = -mv.xyz;
        vW = (modelMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform vec3 tint; uniform float strength;
      varying vec3 vN; varying vec3 vV; varying vec3 vW;
      void main() {
        vec3 n = normalize(vN) * (gl_FrontFacing ? 1.0 : -1.0);
        vec3 v = normalize(vV);
        float rim = pow(1.0 - abs(dot(n, v)), 2.2);
        float key = pow(max(dot(n, normalize(vec3(-0.5, 0.75, 0.45))), 0.0), 18.0);
        float fill = pow(max(dot(n, normalize(vec3(0.7, -0.3, 0.5))), 0.0), 6.0);
        float body = 0.07 + 0.1 * smoothstep(-2.0, 2.0, vW.y);
        vec3 col = tint * (body + rim * 0.95 + fill * 0.22) + vec3(key * 0.75);
        gl_FragColor = vec4(col * strength, 1.0);
      }`,
  });

  const object = (geo: InstanceType<typeof THREE.BufferGeometry>, color: string, strength: number) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(geo, glass(color, strength * 0.55, THREE.BackSide)));
    g.add(new THREE.Mesh(geo, glass(color, strength, THREE.FrontSide)));
    scene.add(g);
    return g;
  };

  // Ethics is largest, brightest and in front.
  const ethics = object(new THREE.TorusGeometry(1.15, 0.42, small ? 32 : 64, small ? 64 : 128), '#8FD3A5', 1.2);
  const knowledge = object(new THREE.IcosahedronGeometry(0.92, 0), '#FFAE4D', 0.8);
  const building = object(new THREE.RoundedBoxGeometry(1.35, 1.35, 1.35, 5, 0.3), '#F08A8A', 0.75);
  knowledge.add(new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.93, 0)),
    new THREE.LineBasicMaterial({ color: '#FFAE4D', transparent: true, opacity: 0.28 }),
  ));

  // Soft pools of light under each object.
  const disc = document.createElement('canvas');
  disc.width = disc.height = 128;
  const ctx = disc.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const map = new THREE.CanvasTexture(disc);
  const pool = (color: string, size: number, opacity: number) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
    m.rotation.x = -Math.PI / 2;
    m.position.y = -2.15;
    scene.add(m);
    return m;
  };
  const pools = [pool('#8FD3A5', 5.2, 0.34), pool('#FFAE4D', 3.2, 0.16), pool('#F08A8A', 3.2, 0.16)];

  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = Math.max(11, 9.6 / Math.min(camera.aspect, 1.2));
    camera.updateProjectionMatrix();
  };
  resize();
  host.append(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden', 'true');

  let px = 0, py = 0, x = 0, y = 0, t = 0, last = performance.now(), frame = 0, visible = true;
  const point = (e: PointerEvent) => { px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5; };
  const draw = (now: number) => {
    t += Math.min(now - last, 50) / 1000;
    last = now;
    x += (px - x) * 0.04;
    y += (py - y) * 0.04;
    const a = t * 0.14;
    // Ethics holds the front; the other two circle behind it.
    ethics.position.set(Math.sin(t * 0.3) * 0.12 + x * 0.5, -0.35 + Math.sin(t * 0.55) * 0.1 - y * 0.3, 1.3);
    ethics.rotation.set(-0.35 + y * 0.5, Math.sin(t * 0.25) * 0.45 + x * 0.7, -0.25);
    knowledge.position.set(-1.9 + Math.sin(a) * 0.6 + x * 0.25, 1.25 + Math.sin(t * 0.45 + 2) * 0.14, -1.2 + Math.cos(a) * 0.8);
    knowledge.rotation.set(t * 0.11, t * 0.16, 0.2);
    building.position.set(1.9 + Math.sin(a + 3.14) * 0.6 + x * 0.25, 0.95 + Math.sin(t * 0.5 + 4) * 0.14, -1.2 + Math.cos(a + 3.14) * 0.8);
    building.rotation.set(0.4 + t * 0.07, t * 0.13, 0.15);
    [ethics, knowledge, building].forEach((o, i) => { pools[i].position.x = o.position.x; pools[i].position.z = o.position.z; });
    camera.position.x = x * 0.6;
    camera.lookAt(0, -0.1, 0);
    renderer.render(scene, camera);
    host.classList.add('live');
    frame = requestAnimationFrame(draw);
  };
  const play = () => { if (!frame && visible && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(draw); } };
  const pause = () => { cancelAnimationFrame(frame); frame = 0; };
  const onVisibility = () => (document.hidden ? pause() : play());
  const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) play(); else pause(); });
  const sized = new ResizeObserver(resize);

  const destroy = () => {
    pause();
    seen.disconnect();
    sized.disconnect();
    removeEventListener('pointermove', point);
    document.removeEventListener('visibilitychange', onVisibility);
    document.removeEventListener('astro:before-swap', destroy);
    scene.traverse((o) => {
      const m = o as InstanceType<typeof THREE.Mesh>;
      m.geometry?.dispose();
      (m.material as { dispose?: () => void } | undefined)?.dispose?.();
    });
    map.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };
  addEventListener('pointermove', point, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  document.addEventListener('astro:before-swap', destroy);
  renderer.domElement.addEventListener('webglcontextlost', () => { pause(); host.classList.remove('live'); });
  seen.observe(host);
  sized.observe(host);
  play();
}
