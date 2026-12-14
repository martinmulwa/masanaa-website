/**
 * MaSanaa Custom Studio — Real-Time Three.js 3D Hand & Wrist Preview
 * Author: MULWA
 */

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { STUDIO_BEAD_COLORS, StudioProductId } from './customizerData';
import { decodeHandModelBuffer } from './handModelData';

export interface WristPreview3DHandle {
  setViewPreset: (preset: 'full' | 'near') => void;
  capturePng: () => string | null;
}

interface WristPreview3DProps {
  productId: StudioProductId;
  cols: number;
  rows: number;
  grid: number[];
  leatherHex: string;
  autoSpin: boolean;
  onToggleSpin: () => void;
}

const ARM_PROFILE: Array<[number, number]> = [
  [0.2, 1],
  [0, 1],
  [-0.6, 0.97],
  [-1.6, 1.2],
  [-3.2, 1.55],
  [-4.6, 1.7],
  [-6, 1.6],
];

function evaluateArmRadius(y: number): number {
  for (let i = 1; i < ARM_PROFILE.length; i++) {
    if (y >= ARM_PROFILE[i][0]) {
      const [upperY, upperR] = ARM_PROFILE[i - 1];
      const [lowerY, lowerR] = ARM_PROFILE[i];
      return lowerR + ((upperR - lowerR) * (y - lowerY)) / (upperY - lowerY);
    }
  }
  return 1.6;
}

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (!ext) return false;
    const rendererStr = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
  } catch {
    return false;
  }
}

export const WristPreview3D = forwardRef<WristPreview3DHandle, WristPreview3DProps>(
  function WristPreview3D(
    { productId, cols, rows, grid, leatherHex, autoSpin, onToggleSpin },
    ref
  ) {
    const stageRef = useRef<HTMLDivElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [loadingState, setLoadingState] = useState<'loading' | 'ready' | 'error'>('loading');
    const [errorText, setErrorText] = useState<string>('');
    const [activeView, setActiveView] = useState<'full' | 'near'>('full');

    // Mutable refs shared safely between React updates and imperative Three.js scene
    const sceneCtxRef = useRef<{
      renderer: THREE.WebGLRenderer;
      scene: THREE.Scene;
      camera: THREE.PerspectiveCamera;
      controls: OrbitControls;
      pieceGroup: THREE.Group;
      beadsMesh: THREE.InstancedMesh | null;
      handMetrics: { rx: number; rz: number; cx: number; cz: number };
      dirty: boolean;
      isSoftwareGl: boolean;
    } | null>(null);

    const latestPropsRef = useRef({ productId, cols, rows, grid, leatherHex, autoSpin });
    latestPropsRef.current = { productId, cols, rows, grid, leatherHex, autoSpin };

    const moveCamera = (dist: number, targetY = -0.4, prod?: StudioProductId) => {
      const ctx = sceneCtxRef.current;
      if (!ctx) return;
      const activeProd = prod ?? latestPropsRef.current.productId;
      ctx.controls.target.set(0, targetY, 0);
      ctx.camera.position.set(0, targetY, activeProd === 'watch' ? -dist : dist);
      ctx.controls.update();
      ctx.dirty = true;
    };

    useImperativeHandle(ref, () => ({
      setViewPreset: (preset) => {
        setActiveView(preset);
        if (preset === 'near') {
          moveCamera(3.6, -0.4);
        } else {
          moveCamera(latestPropsRef.current.productId === 'watch' ? 7 : 11, -0.4);
        }
      },
      capturePng: () => {
        const ctx = sceneCtxRef.current;
        if (!ctx) return null;
        ctx.controls.update();
        ctx.renderer.render(ctx.scene, ctx.camera);
        return ctx.renderer.domElement.toDataURL('image/png');
      },
    }));

    const rebuildPieceGeometry = () => {
      const ctx = sceneCtxRef.current;
      if (!ctx) return;

      const {
        productId: prod,
        cols: cCount,
        rows: rCount,
        leatherHex: hideHex,
        grid: patternGrid,
      } = latestPropsRef.current;
      const { rx, rz, cx, cz } = ctx.handMetrics;

      // Cleanly dispose previous piece meshes/geometries/materials
      ctx.pieceGroup.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.geometry.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material.dispose();
          }
        }
      });
      ctx.pieceGroup.clear();
      ctx.beadsMesh = null;

      const rowPitch = 0.042;
      const bandHeight = rCount * rowPitch;
      const topY = -0.22;
      const beadRadialOffset = prod === 'shanga' ? 0.025 : 0.045;

      const makeMaterial = (hex: string, roughness = 0.5, metalness = 0.1) =>
        new THREE.MeshStandardMaterial({
          color: hex,
          roughness,
          metalness,
          side: THREE.DoubleSide,
        });

      // Leather base band for Leather bracelet and Watch strap
      if (prod !== 'shanga') {
        const strapGeo = new THREE.CylinderGeometry(1, 1, bandHeight + 0.07, 72, 8, true);
        strapGeo.translate(0, topY - bandHeight / 2 + rowPitch / 2, 0);
        const pos = strapGeo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const y = pos.getY(i);
          const taper = evaluateArmRadius(y);
          pos.setX(i, cx + pos.getX(i) * (rx * taper + 0.022));
          pos.setZ(i, cz + pos.getZ(i) * (rz * taper + 0.022));
        }
        strapGeo.computeVertexNormals();
        ctx.pieceGroup.add(new THREE.Mesh(strapGeo, makeMaterial(hideHex, 0.75, 0)));
      }

      // Instanced beads mesh
      const beadGeo = new THREE.SphereGeometry(1, 10, 8);
      const beadMat = makeMaterial('#ffffff', 0.25, 0.1);
      const instanced = new THREE.InstancedMesh(beadGeo, beadMat, cCount * rCount);
      instanced.frustumCulled = false;

      const dummy = new THREE.Object3D();
      const color = new THREE.Color();

      for (let r = 0; r < rCount; r++) {
        for (let c = 0; c < cCount; c++) {
          const idx = r * cCount + c;
          const angle = ((c + (r % 2) / 2) / cCount - 0.5) * Math.PI * 2;
          const y = topY - r * rowPitch;
          const taper = evaluateArmRadius(y);
          const u = rx * taper + beadRadialOffset;
          const d = rz * taper + beadRadialOffset;

          const sinA = Math.sin(angle);
          const cosA = Math.cos(angle);
          dummy.position.set(cx + sinA * u, y, cz + cosA * d);
          dummy.rotation.set(0, Math.atan2(sinA * d, cosA * u), 0);

          const colStep = (Math.PI * (u + d)) / cCount;
          const hideForWatchCase = prod === 'watch' && Math.abs(angle) > Math.PI * 0.76;
          dummy.scale
            .set(colStep * 0.55, rowPitch * 0.55, 0.024)
            .multiplyScalar(hideForWatchCase ? 0 : 1);
          dummy.updateMatrix();
          instanced.setMatrixAt(idx, dummy.matrix);

          const colorIdx = patternGrid[idx] ?? 0;
          color.set(STUDIO_BEAD_COLORS[colorIdx]?.hex || '#141414');
          instanced.setColorAt(idx, color);
        }
      }

      instanced.instanceMatrix.needsUpdate = true;
      if (instanced.instanceColor) {
        instanced.instanceColor.needsUpdate = true;
      }

      ctx.beadsMesh = instanced;
      ctx.pieceGroup.add(instanced);

      // Watch case, dial, and hands on inner wrist when Watch strap is selected
      if (prod === 'watch') {
        const centerY = topY - bandHeight / 2 + rowPitch / 2;
        const backZ = cz - (rz * evaluateArmRadius(centerY) + 0.09);

        const addDisc = (
          radius: number,
          thickness: number,
          hex: string,
          zOffset: number,
          metalness: number
        ) => {
          const discGeo = new THREE.CylinderGeometry(radius, radius, thickness, 48);
          const disc = new THREE.Mesh(discGeo, makeMaterial(hex, 0.2, metalness));
          disc.rotation.x = Math.PI / 2;
          disc.position.set(cx, centerY, backZ + zOffset);
          ctx.pieceGroup.add(disc);
        };

        addDisc(0.25, 0.1, '#d9d4cc', 0, 1);
        addDisc(0.215, 0.02, '#14181f', -0.052, 0.2);

        const hands: Array<[number, number, number, number]> = [
          [0.015, 0.15, 0, 0.06],
          [0.11, 0.015, 0.045, 0],
        ];
        hands.forEach(([w, h, ox, oy]) => {
          const handMesh = new THREE.Mesh(
            new THREE.BoxGeometry(w, h, 0.01),
            makeMaterial('#ffffff', 0.5, 0.1)
          );
          handMesh.position.set(cx + ox, centerY + oy, backZ - 0.068);
          ctx.pieceGroup.add(handMesh);
        });
      }

      ctx.dirty = true;
    };

    // Initialize WebGLRenderer, scene, lighting environment, controls, and GLTF hand model once
    useEffect(() => {
      const stage = stageRef.current;
      const canvas = canvasRef.current;
      if (!stage || !canvas) return;

      let disposed = false;
      const isSoftwareGl = detectSoftwareGl();

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: !isSoftwareGl,
          alpha: true,
          preserveDrawingBuffer: true,
          powerPreference: 'high-performance',
        });
      } catch {
        setLoadingState('error');
        setErrorText('3D preview requires WebGL, which is unavailable in this browser.');
        return;
      }

      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const scene = new THREE.Scene();
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      roomEnv.dispose();
      pmremGenerator.dispose();

      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.set(0, -0.4, latestPropsRef.current.productId === 'watch' ? -11 : 11);

      const controls = new OrbitControls(camera, canvas);
      controls.target.set(0, -0.4, 0);
      controls.enablePan = false;
      controls.enableDamping = !isSoftwareGl;
      controls.minDistance = 3;
      controls.maxDistance = 16;
      controls.autoRotate = latestPropsRef.current.autoSpin;
      controls.autoRotateSpeed = 2.0;

      const handMaterial = new THREE.MeshStandardMaterial({
        color: '#e9e6e2',
        metalness: 1,
        roughness: 0.09,
        side: THREE.DoubleSide,
      });

      const pieceGroup = new THREE.Group();
      scene.add(pieceGroup);

      const handMetrics = { rx: 0.34, rz: 0.25, cx: 0, cz: 0 };

      sceneCtxRef.current = {
        renderer,
        scene,
        camera,
        controls,
        pieceGroup,
        beadsMesh: null,
        handMetrics,
        dirty: true,
        isSoftwareGl,
      };

      const onControlsChange = () => {
        if (sceneCtxRef.current) sceneCtxRef.current.dirty = true;
      };
      controls.addEventListener('change', onControlsChange);

      const handleResize = () => {
        if (!stage || disposed) return;
        const w = Math.max(1, stage.clientWidth);
        const h = Math.max(1, stage.clientHeight);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        if (sceneCtxRef.current) sceneCtxRef.current.dirty = true;
      };

      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(stage);
      handleResize();

      // Load articulated GLTF hand model from embedded buffer
      const loader = new GLTFLoader();
      const buffer = decodeHandModelBuffer();
      let handRoot: THREE.Object3D | null = null;
      let forearmMesh: THREE.Mesh | null = null;

      loader.parse(
        buffer,
        '',
        (gltf) => {
          if (disposed) return;
          const handScene = gltf.scene;
          handScene.updateMatrixWorld(true);

          const getLandmark = (name: string) => {
            const obj = handScene.getObjectByName(name);
            return obj ? obj.getWorldPosition(new THREE.Vector3()) : new THREE.Vector3();
          };

          const wrist = getLandmark('wrist');
          const dirY = getLandmark('middle-finger-tip').sub(wrist);
          const handLen = dirY.length() || 1;
          dirY.normalize();

          const dirX = getLandmark('thumb-tip').sub(wrist);
          dirX.addScaledVector(dirY, -dirX.dot(dirY)).normalize().negate();
          const dirZ = new THREE.Vector3().crossVectors(dirX, dirY);

          const holder = new THREE.Group();
          const offsetGroup = new THREE.Group();
          offsetGroup.position.copy(wrist).negate();
          offsetGroup.add(handScene);
          holder.add(offsetGroup);

          const basis = new THREE.Matrix4().makeBasis(dirX, dirY, dirZ).transpose();
          holder.quaternion.setFromRotationMatrix(basis);
          holder.scale.setScalar(2 / handLen);
          scene.add(holder);
          holder.updateMatrixWorld(true);
          handRoot = holder;

          const wristBox = new THREE.Box3();
          const v = new THREE.Vector3();
          handScene.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
              const mesh = child as THREE.Mesh;
              mesh.material = handMaterial;
              mesh.frustumCulled = false;
              const posAttr = mesh.geometry.attributes.position;
              for (let i = 0; i < posAttr.count; i++) {
                mesh.getVertexPosition(i, v).applyMatrix4(mesh.matrixWorld);
                if (Math.abs(v.y) < 0.12) {
                  wristBox.expandByPoint(v);
                }
              }
            }
          });

          if (!wristBox.isEmpty()) {
            handMetrics.rx = (wristBox.max.x - wristBox.min.x) / 2;
            handMetrics.rz = (wristBox.max.z - wristBox.min.z) / 2;
            handMetrics.cx = (wristBox.max.x + wristBox.min.x) / 2;
            handMetrics.cz = (wristBox.max.z + wristBox.min.z) / 2;
          }

          // Sculpted metallic forearm tapering cleanly down from wrist
          const armGeo = new THREE.CylinderGeometry(1, 1, 6, 64, 60, true);
          armGeo.translate(0, -3, 0);
          const armPos = armGeo.attributes.position;
          for (let i = 0; i < armPos.count; i++) {
            const y = armPos.getY(i);
            const taper = evaluateArmRadius(y);
            armPos.setXYZ(
              i,
              handMetrics.cx + armPos.getX(i) * handMetrics.rx * taper,
              y,
              handMetrics.cz + armPos.getZ(i) * handMetrics.rz * taper
            );
          }
          armGeo.computeVertexNormals();
          forearmMesh = new THREE.Mesh(armGeo, handMaterial);
          scene.add(forearmMesh);

          rebuildPieceGeometry();
          setLoadingState('ready');
        },
        () => {
          if (disposed) return;
          setLoadingState('error');
          setErrorText('The 3D hand model could not load.');
        }
      );

      let rafId = 0;
      let lastSoftwareFrame = 0;
      const tick = (now: number) => {
        if (disposed) return;
        rafId = requestAnimationFrame(tick);

        if (isSoftwareGl && now - lastSoftwareFrame < 42) {
          return;
        }
        lastSoftwareFrame = now;

        const moved = controls.update();
        if (moved || controls.autoRotate || (sceneCtxRef.current && sceneCtxRef.current.dirty)) {
          renderer.render(scene, camera);
          if (sceneCtxRef.current) sceneCtxRef.current.dirty = false;
        }
      };
      rafId = requestAnimationFrame(tick);

      return () => {
        disposed = true;
        cancelAnimationFrame(rafId);
        resizeObserver.disconnect();
        controls.removeEventListener('change', onControlsChange);
        controls.dispose();

        pieceGroup.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.geometry.dispose();
            if (Array.isArray(mesh.material)) {
              mesh.material.forEach((m) => m.dispose());
            } else {
              mesh.material.dispose();
            }
          }
        });
        pieceGroup.clear();

        if (handRoot) {
          handRoot.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
              (child as THREE.Mesh).geometry.dispose();
            }
          });
          scene.remove(handRoot);
        }
        if (forearmMesh) {
          forearmMesh.geometry.dispose();
          scene.remove(forearmMesh);
        }

        handMaterial.dispose();
        envRT.dispose();
        renderer.dispose();
        sceneCtxRef.current = null;
      };
    }, []);

    // Rebuild 3D beadwork geometry when structural dimensions, product, or leather tone change
    useEffect(() => {
      rebuildPieceGeometry();
    }, [productId, cols, rows, leatherHex]);

    // Update bead instance colours immediately when pattern grid changes (fast path, no rebuild)
    useEffect(() => {
      const ctx = sceneCtxRef.current;
      if (!ctx || !ctx.beadsMesh) return;
      const instanced = ctx.beadsMesh;
      if (instanced.count !== grid.length) {
        rebuildPieceGeometry();
        return;
      }
      const color = new THREE.Color();
      for (let i = 0; i < grid.length; i++) {
        color.set(STUDIO_BEAD_COLORS[grid[i]]?.hex || '#141414');
        instanced.setColorAt(i, color);
      }
      if (instanced.instanceColor) {
        instanced.instanceColor.needsUpdate = true;
      }
      ctx.dirty = true;
    }, [grid]);

    // Reset camera direction when switching between bracelets and watch strap
    useEffect(() => {
      setActiveView('full');
      moveCamera(productId === 'watch' ? 7 : 11, -0.4, productId);
    }, [productId]);

    // Sync auto-rotate Spin toggle
    useEffect(() => {
      const ctx = sceneCtxRef.current;
      if (!ctx) return;
      ctx.controls.autoRotate = autoSpin;
      ctx.dirty = true;
    }, [autoSpin]);

    const handleViewPreset = (preset: 'full' | 'near') => {
      setActiveView(preset);
      if (preset === 'near') {
        moveCamera(3.6, -0.4);
      } else {
        moveCamera(productId === 'watch' ? 7 : 11, -0.4);
      }
    };

    return (
      <div
        ref={stageRef}
        className="relative h-[44dvh] min-h-[300px] w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[radial-gradient(circle_at_50%_40%,var(--surface-elevated),var(--surface-card))] lg:h-full lg:min-h-[540px]"
      >
        <canvas
          ref={canvasRef}
          aria-label="Interactive 3D beadwork wrist preview"
          className="absolute inset-0 h-full w-full touch-none block"
        />

        <p className="pointer-events-none absolute top-3.5 left-4 right-4 text-center text-xs font-medium text-[var(--ink-secondary)]">
          Drag to rotate, scroll or pinch to zoom
        </p>

        {loadingState === 'loading' && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] shadow-sm">
              Loading 3D hand…
            </span>
          </div>
        )}

        {loadingState === 'error' && (
          <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
            <p className="max-w-xs rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-4 py-3 text-sm text-[var(--ink-secondary)]">
              {errorText || '3D preview unavailable.'}
            </p>
          </div>
        )}

        {/* Solid opaque floating camera buttons (never backdrop-blur over WebGL canvas) */}
        <div className="absolute bottom-3.5 left-3.5 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleViewPreset('full')}
            aria-pressed={activeView === 'full'}
            className={`min-h-[34px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              activeView === 'full'
                ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                : 'border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--ink-primary)] hover:bg-[var(--surface-card)]'
            }`}
          >
            Full arm
          </button>
          <button
            type="button"
            onClick={() => handleViewPreset('near')}
            aria-pressed={activeView === 'near'}
            className={`min-h-[34px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              activeView === 'near'
                ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                : 'border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--ink-primary)] hover:bg-[var(--surface-card)]'
            }`}
          >
            Close-up
          </button>
          <button
            type="button"
            onClick={onToggleSpin}
            aria-pressed={autoSpin}
            className={`min-h-[34px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              autoSpin
                ? 'bg-[var(--accent-crimson)] text-white'
                : 'border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--ink-primary)] hover:bg-[var(--surface-card)]'
            }`}
          >
            Spin
          </button>
        </div>
      </div>
    );
  }
);
