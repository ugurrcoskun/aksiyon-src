import React, { useEffect, useRef, useState } from "react";
import {
  AmbientLight, BoxGeometry, DirectionalLight, Group, MathUtils, Mesh,
  MeshStandardMaterial, OrthographicCamera, Scene, WebGLRenderer,
} from "three";
import { Icon } from "./ui/icon.jsx";
import { Button } from "./components/ui/button.jsx";

const initialView = { azimuth: 0.77, elevation: 0.52 };

function createRoom() {
  const room = new Group();
  const material = (color) => new MeshStandardMaterial({ color, roughness: 0.92 });
  const wall = material(0xe4dedb);
  const trim = material(0x89797d);
  const base = material(0x726968);
  const outerBase = material(0x4c4547);
  const plankMaterials = [0xcfac79, 0xd4b583, 0xddbe8c, 0xceab7f].map(material);
  const glass = material(0xa6bec3);
  const shadow = material(0x665d61);

  function box(width, height, depth, x, y, z, finish) {
    const mesh = new Mesh(new BoxGeometry(width, height, depth), finish);
    mesh.position.set(x, y, z);
    room.add(mesh);
    return mesh;
  }

  box(5.95, 0.17, 4.75, 0, -0.23, 0, outerBase);
  box(5.8, 0.16, 4.6, 0, -0.095, 0, base);
  for (let row = 0; row < 16; row += 1) {
    const finish = plankMaterials[(row * 3 + Math.floor(row / 3)) % plankMaterials.length];
    box(5.58, 0.04, 0.274, 0.07, 0.012, -2.19 + row * 0.28, finish);
  }

  // The two open sides make it possible to see inside the model from above.
  box(0.16, 2.65, 4.6, -2.8, 1.325, 0, wall);
  box(5.75, 0.15, 0.16, 0, 2.575, -2.22, trim);
  box(0.18, 0.15, 4.58, -2.8, 2.575, 0, trim);
  box(5.75, 0.94, 0.16, 0, 0.47, -2.22, wall);
  box(5.75, 0.52, 0.16, 0, 2.265, -2.22, wall);
  box(1.35, 1.065, 0.16, -2.2, 1.4725, -2.22, wall);
  box(1.94, 1.065, 0.16, 1.9, 1.4725, -2.22, wall);

  box(2.45, 0.13, 0.23, -0.3, 0.96, -2.19, shadow);
  box(2.45, 0.1, 0.19, -0.3, 1.99, -2.19, shadow);
  box(0.08, 1.04, 0.19, -1.49, 1.48, -2.19, shadow);
  box(0.08, 1.04, 0.19, 0.89, 1.48, -2.19, shadow);
  box(0.06, 0.98, 0.15, -0.3, 1.48, -2.19, shadow);
  box(2.31, 0.97, 0.046, -0.3, 1.48, -2.25, glass);

  box(0.13, 0.13, 4.36, -2.69, 0.1, 0.02, trim);
  box(5.55, 0.13, 0.13, 0.07, 0.1, -2.08, trim);
  return room;
}

export default function TourViewer() {
  const mountRef = useRef(null);
  const viewRef = useRef(initialView);
  const redrawRef = useRef(null);
  const dragRef = useRef(null);
  const [unavailable, setUnavailable] = useState(false);

  function changeView(azimuth, elevation = viewRef.current.elevation) {
    viewRef.current = { azimuth, elevation: MathUtils.clamp(elevation, 0.26, 1.2) };
    redrawRef.current?.();
  }

  useEffect(() => {
    const mount = mountRef.current;
    let renderer;
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      setUnavailable(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);
    const scene = new Scene();
    const camera = new OrthographicCamera(-4, 4, 4, -4, 0.1, 60);
    const room = createRoom();
    const sky = new AmbientLight(0xf9f5fa, 1.8);
    const sun = new DirectionalLight(0xfff6e0, 2);
    sun.position.set(4, 8, 2);
    scene.add(room, sky, sun);

    const centerY = 1.04;
    function draw() {
      const { azimuth, elevation } = viewRef.current;
      const distance = 12;
      const radius = distance * Math.cos(elevation);
      camera.position.set(radius * Math.sin(azimuth), centerY + distance * Math.sin(elevation), radius * Math.cos(azimuth));
      camera.lookAt(0, centerY, 0);
      renderer.render(scene, camera);
    }

    function resize() {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      if (!width || !height) return;
      const aspect = width / height;
      const vertical = Math.max(3.55, 4.35 / aspect);
      camera.left = -vertical * aspect;
      camera.right = vertical * aspect;
      camera.top = vertical;
      camera.bottom = -vertical;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      draw();
    }

    function handleContextLoss(event) {
      event.preventDefault();
      setUnavailable(true);
    }

    renderer.domElement.addEventListener("webglcontextlost", handleContextLoss);
    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    redrawRef.current = draw;
    resize();

    return () => {
      observer.disconnect();
      redrawRef.current = null;
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLoss);
      renderer.domElement.remove();
      const materials = new Set();
      room.traverse((object) => {
        if (object.isMesh) {
          object.geometry.dispose();
          materials.add(object.material);
        }
      });
      for (const material of materials) material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, []);

  function startDrag(event) {
    if (event.button !== 0 || !event.isPrimary) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY, ...viewRef.current };
  }

  function drag(event) {
    const start = dragRef.current;
    if (!start || event.pointerId !== start.id) return;
    changeView(start.azimuth - (event.clientX - start.x) * 0.012, start.elevation + (event.clientY - start.y) * 0.008);
  }

  return (
    <div className="tour-viewer">
      <div className="tour-stage"
        onPointerDown={unavailable ? undefined : startDrag}
        onPointerMove={drag}
        onLostPointerCapture={() => { dragRef.current = null; }}
      >
        <div ref={mountRef} aria-hidden="true" hidden={unavailable} />
        {unavailable && <img src="/images/tur-demo.webp" width="760" height="570" alt="Örnek boş odanın sabit görünümü" />}
      </div>
      {unavailable ? (
        <p className="tour-unavailable" role="status">Etkileşimli görünüm bu tarayıcıda kullanılamıyor. Örnek odanın sabit görünümü gösteriliyor.</p>
      ) : (
        <div className="tour-controls" role="group" aria-label="3D görünüm kontrolleri">
          <Button type="button" variant="outline" size="sm" aria-label="Sola döndür" onClick={() => changeView(viewRef.current.azimuth - Math.PI / 8)}><Icon name="rotate" /></Button>
          <Button type="button" variant="outline" size="sm" aria-label="Sağa döndür" onClick={() => changeView(viewRef.current.azimuth + Math.PI / 8)}><Icon name="rotate-clockwise" /></Button>
          <Button type="button" variant="outline" size="sm" onClick={() => changeView(initialView.azimuth, initialView.elevation)}><Icon name="focus-2" size={17} />Görünümü sıfırla</Button>
        </div>
      )}
    </div>
  );
}
