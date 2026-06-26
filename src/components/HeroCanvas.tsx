import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const W = mount.clientWidth;
    const H = mount.clientHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 1000);
    camera.position.z = 5;

    // Particle field
    const count = 2000;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;

      const isRed = Math.random() > 0.6;
      colors[i * 3] = isRed ? 0.8 + Math.random() * 0.2 : 1;
      colors[i * 3 + 1] = isRed ? 0 : 1;
      colors[i * 3 + 2] = isRed ? 0 : 1;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
    });

    const particles = new THREE.Points(geo, mat);
    scene.add(particles);

    // Floating hexagonal rings
    const hexGeo = new THREE.RingGeometry(0.8, 1, 6);
    const hexMat = new THREE.MeshBasicMaterial({
      color: 0xcc0000,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.15,
      wireframe: false,
    });

    const rings: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const ring = new THREE.Mesh(hexGeo, hexMat.clone());
      ring.position.set(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 5,
        -2 - Math.random() * 3
      );
      ring.scale.setScalar(0.5 + Math.random() * 1.5);
      scene.add(ring);
      rings.push(ring);
    }

    // Grid lines
    const gridMat = new THREE.LineBasicMaterial({ color: 0xcc0000, transparent: true, opacity: 0.08 });
    for (let i = -10; i <= 10; i += 2) {
      const hGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-12, i, -4), new THREE.Vector3(12, i, -4)]);
      scene.add(new THREE.Line(hGeo, gridMat));
      const vGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(i, -8, -4), new THREE.Vector3(i, 8, -4)]);
      scene.add(new THREE.Line(vGeo, gridMat));
    }

    let mouse = { x: 0, y: 0 };
    const onMouse = (e: MouseEvent) => {
      mouse.x = (e.clientX / W - 0.5) * 2;
      mouse.y = -(e.clientY / H - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouse);

    let frame = 0;
    const animate = () => {
      frame++;
      const t = frame * 0.005;

      particles.rotation.y = t * 0.03 + mouse.x * 0.05;
      particles.rotation.x = mouse.y * 0.03;

      rings.forEach((r, i) => {
        r.rotation.z = t * (0.2 + i * 0.1);
        r.position.y += Math.sin(t + i) * 0.002;
        (r.material as THREE.MeshBasicMaterial).opacity = 0.08 + Math.sin(t * 0.5 + i) * 0.06;
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    let rafId = requestAnimationFrame(animate);

    const onResize = () => {
      if (!mount) return;
      const nW = mount.clientWidth, nH = mount.clientHeight;
      camera.aspect = nW / nH;
      camera.updateProjectionMatrix();
      renderer.setSize(nW, nH);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{ position: 'absolute', inset: 0, zIndex: 0 }}
    />
  );
}
