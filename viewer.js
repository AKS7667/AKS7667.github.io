import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';

const MODEL = 'models/arm.stl';

const canvas = document.getElementById('viewer');
const note = document.getElementById('viewer-note');
if (canvas) {
  const fail = (msg) => {
    canvas.style.display = 'none';
    if (note) note.textContent = msg;
  };

  const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 10000);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x555566, 2.1));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(1, 1.3, 1);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xffffff, 0.7);
  fill.position.set(-1, 0.4, -0.8);
  scene.add(fill);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = false;
  controls.enablePan = false;

  let ready = false;
  const draw = () => { if (ready) renderer.render(scene, camera); };
  controls.addEventListener('change', draw);

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    draw();
  };
  addEventListener('resize', resize);

  new STLLoader().load(
    MODEL,
    (geometry) => {
      geometry.computeVertexNormals();
      geometry.center();

      const mesh = new THREE.Mesh(
        geometry,
        new THREE.MeshStandardMaterial({ color: 0x9aa3ad, metalness: 0.15, roughness: 0.6 })
      );
      scene.add(mesh);

      geometry.computeBoundingSphere();
      const r = geometry.boundingSphere.radius || 1;
      camera.position.set(r * 1.5, r * 1.1, r * 1.9);
      camera.near = r / 100;
      camera.far = r * 100;
      controls.target.set(0, 0, 0);
      controls.minDistance = r * 0.6;
      controls.maxDistance = r * 6;
      controls.update();

      ready = true;
      if (note) note.textContent = 'Drag to rotate, scroll to zoom.';
      resize();
    },
    undefined,
    () => fail('The 3D model is not published yet.')
  );

  const paint = () => renderer.setClearColor(new THREE.Color(css('--sunk') || '#f0f0f0'), 1);
  paint();
  new MutationObserver(() => { paint(); draw(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  resize();
}
