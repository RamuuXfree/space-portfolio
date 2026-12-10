import * as T from 'three';
import { stops } from '../data/chart';
export interface Passage {
  progress: number;
  leaf: number;
  index: number;
}
export function buildArchipelago(host: HTMLElement, read: () => Passage, paused: () => boolean) {
  const renderer = new T.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'low-power',
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.35));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  host.prepend(renderer.domElement);
  const scene = new T.Scene();
  renderer.setClearColor(0, 0);
  const camera = new T.OrthographicCamera(-12, 12, 12, -12, 0.1, 140);
  scene.add(new T.HemisphereLight(0xfff1d1, 0x566c61, 2.2));
  const sun = new T.DirectionalLight(0xffe3aa, 2.4);
  sun.position.set(-10, 22, -9);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18 });
  sun.shadow.mapSize.set(512, 512);
  sun.shadow.normalBias = 0.025;
  scene.add(sun);
  const mat = (color: string) =>
    new T.MeshStandardMaterial({ color, roughness: 0.92, flatShading: true });
  const sand = mat('#ddbd7e'),
    rock = mat('#ad9065'),
    grass = mat('#8b975e'),
    pine = mat('#405e45'),
    wood = mat('#79533a'),
    hullWood = mat('#74462c'),
    deck = mat('#d29f61'),
    paper = mat('#f6e6bf'),
    ink = mat('#644e37'),
    red = mat('#a23c31');
  const mesh = (
    parent: T.Object3D,
    g: T.BufferGeometry,
    m: T.Material | T.Material[],
    x = 0,
    y = 0,
    z = 0,
  ) => {
    const o = new T.Mesh(g, m);
    o.position.set(x, y, z);
    o.castShadow = true;
    o.receiveShadow = true;
    parent.add(o);
    return o;
  };
  const box = (
    p: T.Object3D,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    m: T.Material,
  ) => mesh(p, new T.BoxGeometry(w, h, d), m, x, y, z);
  const sea = mesh(
    scene,
    new T.PlaneGeometry(80, 80),
    new T.ShadowMaterial({ opacity: 0.25 }),
  );
  sea.rotation.x = -Math.PI / 2;
  sea.castShadow = false;
  // Low engraved crests and survey lines share one geometry across the chart.
  const marks: T.Vector3[] = [];
  for (let row = 0; row < 26; row++)
    for (let col = 0; col < 13; col++) {
      const x = col * 2.9 - 18 + 0.8 * Math.sin(row + col * 3),
        z = row * 1.16 - 15;
      for (let k = 0; k < 6; k++) {
        const point = (n: number) =>
          new T.Vector3(x + n * 0.12, 0.018, z + Math.sin((n * Math.PI) / 5) * 0.055);
        marks.push(point(k), point(k + 1));
      }
    }
  const engraving = new T.LineSegments(
    new T.BufferGeometry().setFromPoints(marks),
    new T.LineBasicMaterial({ color: 0x416f70, transparent: true, opacity: 0.34 }),
  );
  scene.add(engraving);
  const docks = stops.map(
    (s) => new T.Vector3((s.dock[0] - 250) / 22, 0.09, (s.dock[1] - 285) / 25),
  );
  const origin = new T.Vector3(-9, 0.09, -9.2);
  const curves = docks.map((d, i) => {
    const a = i ? docks[i - 1] : origin;
    return new T.CubicBezierCurve3(
      a,
      a.clone().add(new T.Vector3(2.1, 0, 1.2)),
      d.clone().add(new T.Vector3(-2.4, 0, -0.48)),
      d,
    );
  });
  const routes = curves.map((c) => {
    mesh(scene, new T.TubeGeometry(c, 64, 0.028, 5, false), mat('#af927d'));
    return mesh(scene, new T.TubeGeometry(c, 64, 0.052, 6, false), red);
  });
  function coastline(
    parent: T.Object3D,
    i: number,
    scale: number,
    height: number,
    y: number,
    material: T.Material,
  ) {
    const shape = new T.Shape();
    for (let k = 0; k <= 64; k++) {
      const a = (k * Math.PI) / 32;
      const r =
        scale *
        (1 + 0.1 * Math.sin(a * 3 + i) + 0.07 * Math.cos(5 * a - i) + 0.035 * Math.sin(9 * a));
      const x = Math.cos(a) * r * 1.6,
        z = Math.sin(a) * r;
      if (!k) shape.moveTo(x, z);
      else shape.lineTo(x, z);
    }
    const geo = new T.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2);
    return mesh(parent, geo, material, 0, y, 0);
  }
  const plankGeo = new T.BoxGeometry(0.125, 0.11, 0.5);
  const pilingGeo = new T.BoxGeometry(0.075, 0.38, 0.075);
  const trunkGeo = new T.CylinderGeometry(0.07, 0.09, 0.6, 6);
  const coneGeo = new T.ConeGeometry(0.37, 0.95, 7);
  const shallowMat = mat('#93baaa');
  const labelPoints: T.Vector3[] = [];
  docks.forEach((p, i) => {
    const isle = new T.Group();
    isle.position.set(p.x, 0, p.z - 1.65);
    scene.add(isle);
    coastline(isle, i, 1.69, 0.016, 0.006, shallowMat);
    coastline(isle, i, 1.43, 0.06, 0.025, sand);
    coastline(isle, i, 1.24, 0.32, 0.08, rock);
    coastline(isle, i, 1.26, 0.045, 0.4, ink);
    coastline(isle, i, 1.24, 0.09, 0.445, sand);
    coastline(isle, i, 1, 0.065, 0.535, grass);
    for (let k = 0; k < 7; k++) mesh(isle, plankGeo, deck, k * 0.14 - 0.73, 0.29, 1.24);
    for (const x of [-0.71, 0.08])
      for (const z of [1.06, 1.43]) mesh(isle, pilingGeo, wood, x, 0.19, z);
    for (let k = 0; k < 3; k++) {
      const x = -1 + k * 0.46,
        z = -0.35 + 0.17 * Math.sin(i + k);
      mesh(isle, trunkGeo, wood, x, 0.86, z);
      mesh(isle, coneGeo, pine, x, 1.32, z);
    }
    if (i === 2) {
      mesh(isle, new T.CylinderGeometry(0.23, 0.37, 1.15, 10), paper, 0.6, 1.12, -0.16);
      mesh(isle, new T.CylinderGeometry(0.28, 0.29, 0.25, 10), red, 0.6, 1.32, -0.16);
      mesh(isle, new T.CylinderGeometry(0.28, 0.28, 0.25, 8), wood, 0.6, 1.8, -0.16);
      mesh(isle, new T.ConeGeometry(0.39, 0.33, 8), red, 0.6, 2.08, -0.16);
    } else if (i === 3) {
      box(isle, 0.42, 0.93, -0.18, 1.14, 0.75, 0.7, rock);
      for (const xx of [-0.1, 0.93]) {
        mesh(isle, new T.CylinderGeometry(0.25, 0.28, 1.04, 8), sand, xx, 1.05, -0.12);
        mesh(isle, new T.ConeGeometry(0.32, 0.42, 8), red, xx, 1.77, -0.12);
      }
    } else if (i === 1) {
      mesh(isle, new T.ConeGeometry(0.72, 1.65, 5), rock, 0.53, 1.32, -0.2);
      mesh(isle, new T.ConeGeometry(0.36, 0.9, 5), sand, 1.05, 0.98, -0.05);
    } else {
      box(isle, 0.57, 0.88, -0.25, 0.73, 0.59, 0.58, paper);
      const roof = mesh(isle, new T.ConeGeometry(0.65, 0.48, 4), red, 0.57, 1.4, -0.25);
      roof.rotation.y = Math.PI / 4;
      box(isle, 0.54, 0.79, 0.05, 0.17, 0.33, 0.04, wood);
    }
    if (i === 5) {
      for (const sign of [-1, 1])
        box(isle, 0.54, 0.61, 0.57, 0.66, 0.045, 0.09, red).rotation.y = sign * 0.65;
    }
    labelPoints.push(new T.Vector3(p.x, 0.56, p.z - 3.15));
  });
  const boat = new T.Group();
  scene.add(boat);
  // Loft a keel and gunwales through five hull stations, with the pointed bow along +X.
  const stations = [
    [-0.83, 0.21],
    [-0.55, 0.35],
    [0.06, 0.39],
    [0.57, 0.25],
    [0.91, 0.012],
  ];
  const verts: number[] = [];
  const indices: number[] = [];
  stations.forEach(([x, width], i) => {
    for (const [y, z] of [
      [0.31, -width],
      [0.02, -width * 0.66],
      [-0.12, 0],
      [0.02, width * 0.66],
      [0.31, width],
    ])
      verts.push(x, y, z);
    if (i)
      for (let j = 0; j < 4; j++) {
        const n = i * 5 + j;
        indices.push(n - 5, n, n + 1, n - 5, n + 1, n - 4);
      }
  });
  const hull = new T.BufferGeometry();
  hull.setAttribute('position', new T.Float32BufferAttribute(verts, 3));
  hull.setIndex(indices);
  hull.computeVertexNormals();
  hullWood.side = T.DoubleSide;
  mesh(boat, hull, hullWood);
  const outline = new T.Shape();
  stations.forEach(([x, z], i) => (i ? outline.lineTo(x, z) : outline.moveTo(x, z)));
  [...stations].reverse().forEach(([x, z]) => outline.lineTo(x, -z));
  outline.closePath();
  const top = new T.ShapeGeometry(outline);
  top.rotateX(-Math.PI / 2);
  mesh(boat, top, deck, 0, 0.31);
  box(boat, -0.82, 0.18, 0, 0.05, 0.27, 0.42, hullWood);
  mesh(boat, new T.CylinderGeometry(0.035, 0.045, 1.38, 8), wood, 0, 0.98);
  const sail = new T.PlaneGeometry(0.94, 0.95, 9, 6);
  const positions = sail.attributes.position;
  for (let j = 0; j < positions.count; j++) {
    const y = positions.getY(j),
      x = positions.getX(j);
    positions.setXYZ(j, x * (1 - 0.45 * (y + 0.5)), y, 0.22 * Math.cos(x * 3) * Math.cos(y * 2.7));
  }
  sail.computeVertexNormals();
  paper.side = T.DoubleSide;
  mesh(boat, sail, paper, 0.03, 1.1, 0.035);
  box(boat, 0.15, 1.72, 0, 0.31, 0.13, 0.035, red);
  const wakeMat = new T.MeshBasicMaterial({
    color: 0xfff5d6,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  for (const side of [-1, 1]) {
    const curl = new T.QuadraticBezierCurve3(
      new T.Vector3(-0.61, 0.02, side * 0.28),
      new T.Vector3(-1.12, 0.01, side * 0.58),
      new T.Vector3(-1.86, 0.015, side * 0.65),
    );
    mesh(boat, new T.TubeGeometry(curl, 14, 0.033, 4, false), wakeMat);
  }
  const leaf = new T.Group();
  scene.add(leaf);
  const sheet = new T.Group();
  leaf.add(sheet);
  const width = 2.6,
    length = 1.6;
  box(sheet, width / 2, 0.026, 0, width, 0.045, length, paper);
  const flap = new T.Group();
  flap.position.x = width;
  sheet.add(flap);
  box(flap, width / 2, 0.036, 0, width, 0.042, length, mat('#eed7a6'));
  for (let j = 0; j < 3; j++)
    box(flap, 1.12, 0.064, -0.39 + j * 0.29, 1.64 - j * 0.12, 0.01, 0.025, wood);
  const frame = new T.BufferGeometry().setFromPoints([
    new T.Vector3(0, 0, -0.8),
    new T.Vector3(5.2, 0, -0.8),
    new T.Vector3(5.2, 0, 0.8),
    new T.Vector3(0, 0, 0.8),
    new T.Vector3(0, 0, -0.8),
  ]);
  const trace = new T.Line(frame, new T.LineBasicMaterial({ color: 0x8e362b }));
  leaf.add(trace);
  const flight = host.closest('.dock-journey')!.querySelector<HTMLElement>('.paper-flight')!;
  const anchors = Array.from(host.querySelectorAll<HTMLAnchorElement>('a'));
  const lastAnchorPos = anchors.map(() => ({ left: '', top: '' }));
  const targetVec = new T.Vector3();
  const camOffsetVec = new T.Vector3();
  const projVec = new T.Vector3();
  const cornerVec = new T.Vector3();
  const pointVec = new T.Vector3();
  const dirVec = new T.Vector3();
  const cornerCoords: [number, number][] = [
    [0, -0.8],
    [5.2, -0.8],
    [5.2, 0.8],
    [0, 0.8],
  ];
  const corners = [
    [0, -0.8],
    [5.2, -0.8],
    [5.2, 0.8],
    [0, 0.8],
    [0, -0.8],
  ];
  let raf = 0,
    visible = true,
    then = 0,
    lastRender = 0,
    prev = -1,
    prevLeaf = -1,
    speed = 0,
    clock = 0,
    cachedPaddingTop = 76;

  function draw(now: number, force = false) {
    raf = 0;
    if (!visible || document.hidden) return;
    const isPaused = paused();
    const state = read();
    const stateChanged =
      force || Math.abs(state.progress - prev) > 0.0001 || Math.abs(state.leaf - prevLeaf) > 0.0001;

    // Throttle idle bobbing to ~30fps when stationary; stop completely when paused and settled.
    if (!stateChanged && speed <= 0.002) {
      if (isPaused) return;
      if (lastRender && now - lastRender < 33) {
        raf = requestAnimationFrame(scheduleDraw);
        return;
      }
    }

    const dt = then ? Math.min(0.1, (now - then) / 1000) : 0.016;
    then = now;
    lastRender = now;

    const idx = Math.max(0, Math.ceil(state.progress) - 1),
      u = state.progress - idx;
    const c = curves[idx];
    c.getPointAt(u, pointVec);
    c.getTangentAt(u, dirVec);
    speed = Math.max(
      speed * Math.exp(-dt * 6),
      prev < 0 ? 0 : Math.min(1, Math.abs(state.progress - prev) * 36),
    );
    prev = state.progress;
    prevLeaf = state.leaf;
    if (!isPaused) clock += dt;

    boat.position.copy(pointVec);
    boat.rotation.y = -Math.atan2(dirVec.z, dirVec.x);
    boat.rotation.z = 0.035 * Math.sin(clock * 2) * (speed + 0.12);
    boat.rotation.x = 0.06 * Math.sin(clock * 1.6) * (speed + 0.2);
    wakeMat.opacity = speed * 0.82;
    routes.forEach((route, i) => {
      const count = route.geometry.index!.count;
      route.geometry.setDrawRange(
        0,
        Math.floor((count * T.MathUtils.clamp(state.progress - i, 0, 1)) / 3) * 3,
      );
    });
    const fraction = state.leaf;

    leaf.position.copy(docks[state.index]);
    leaf.position.y = 0.4;
    leaf.position.z -= 0.66;
    const traceFraction = Math.min(1, fraction * 3);
    for (let j = 1; j < 5; j++) {
      const edge = T.MathUtils.clamp(traceFraction * 4 - j + 1, 0, 1);
      const from = corners[Math.min(j - 1, Math.floor(traceFraction * 4))],
        to = corners[j];
      frame.attributes.position.setXYZ(
        j,
        from[0] + (to[0] - from[0]) * edge,
        0,
        from[1] + (to[1] - from[1]) * edge,
      );
    }
    frame.attributes.position.needsUpdate = true;
    const fold = T.MathUtils.clamp((fraction - 0.22) / 0.78, 0, 1);
    sheet.visible = fold > 0;
    sheet.rotation.z = (1 - fold) * 1.26;
    sheet.scale.setScalar(0.22 + 0.78 * fold);
    flap.rotation.z = (1 - fold) * Math.PI * 0.96;

    const aspect = host.clientWidth / Math.max(host.clientHeight, 1),
      mobile = innerWidth <= 800;
    const aim = mobile ? 0 : 0.23 * Math.min(1, state.progress);
    targetVec.set(pointVec.x * aim, 0, pointVec.z * aim);
    // Use the width of a phone's map to show the length of the route.
    if (mobile) targetVec.set(-0.6, 0, -1.5);
    const half = mobile ? Math.max(4.75, 12.8 / aspect) : Math.max(12, 11 / aspect) * (1 - aim * 0.6);
    camera.left = -half * aspect;
    camera.right = half * aspect;
    camera.top = half;
    camera.bottom = -half;
    if (mobile) camOffsetVec.set(44, 23, 0);
    else camOffsetVec.set(2.1 + state.progress * 0.45, 26, 19);
    camera.position.copy(targetVec).add(camOffsetVec);
    camera.lookAt(targetVec);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();

    for (let i = 0; i < anchors.length; i++) {
      projVec.copy(labelPoints[i]).project(camera);
      const left = (50 + projVec.x * 50).toFixed(2) + '%';
      const top = (50 - projVec.y * 50).toFixed(2) + '%';
      if (lastAnchorPos[i].left !== left) {
        lastAnchorPos[i].left = left;
        anchors[i].style.left = left;
      }
      if (lastAnchorPos[i].top !== top) {
        lastAnchorPos[i].top = top;
        anchors[i].style.top = top;
      }
    }

    const handoff = T.MathUtils.smoothstep(fraction, 0.59, 1);
    flight.hidden = !(handoff > 0 && fraction < 0.999);
    leaf.visible = fraction > 0 && handoff < 0.06;
    if (!flight.hidden) {
      leaf.updateMatrixWorld(true);
      const bounds = host.getBoundingClientRect();
      const chapter = document.getElementById(stops[state.index].id)!.getBoundingClientRect();
      const pageTop = Math.max(cachedPaddingTop, chapter.top);
      const pageHeight = Math.min(chapter.height, innerHeight * 0.68);
      const polygon = cornerCoords
        .map(([x, z], i) => {
          const panel = x === 0 ? sheet : flap;
          cornerVec.set(x === 0 ? 0 : 2.6, 0.065, z);
          panel.localToWorld(cornerVec).project(camera);
          const sx = bounds.left + ((cornerVec.x + 1) * bounds.width) / 2,
            sy = bounds.top + ((1 - cornerVec.y) * bounds.height) / 2;
          const px = T.MathUtils.lerp(
            sx,
            i === 0 || i === 3 ? chapter.left : chapter.right,
            handoff,
          );
          const py = T.MathUtils.lerp(sy, pageTop + (i >= 2 ? pageHeight : 0), handoff);
          return px.toFixed(1) + 'px ' + py.toFixed(1) + 'px';
        })
        .join(',');
      flight.style.clipPath = 'polygon(' + polygon + ')';
    }
    renderer.render(scene, camera);

    if (!isPaused || speed > 0.002) {
      raf = requestAnimationFrame(scheduleDraw);
    }
  }

  function scheduleDraw(now: number) {
    draw(now, false);
  }

  function wake() {
    if (!visible || document.hidden || raf) return;
    raf = requestAnimationFrame((now) => draw(now, true));
  }

  function resize() {
    cachedPaddingTop =
      parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 76;
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    cancelAnimationFrame(raf);
    raf = 0;
    draw(performance.now(), true);
  }

  const ro = new ResizeObserver(resize);
  ro.observe(host);
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      cancelAnimationFrame(raf);
      raf = 0;
      draw(performance.now(), true);
    } else {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  });
  io.observe(host);
  document.addEventListener('visibilitychange', resize);
  window.addEventListener('scroll', wake, { passive: true });
  resize();
  return Object.assign(
    () => {
      flight.hidden = true;
      visible = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', resize);
      window.removeEventListener('scroll', wake);
      const materials = new Set<T.Material>();
      scene.traverse((o) => {
        if (o instanceof T.Mesh || o instanceof T.Line) {
          o.geometry.dispose();
          for (const m of Array.isArray(o.material) ? o.material : [o.material]) materials.add(m);
        }
      });
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    },
    { wake },
  );
}
