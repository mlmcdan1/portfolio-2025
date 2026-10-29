"use client";

import { useEffect, useRef, useState } from "react";
import type { Group, Mesh, MeshBasicMaterial, Texture, WebGLRenderer } from "three";
import { drawPhoneScreen } from "./phoneScreen";
import VoiceMailbox from "./VoiceMailbox";
import { trackContactEvent } from "@/lib/firebase/analytics";
import styles from "./contact.module.css";

export default function ContactPhone() {
  const viewport = useRef<HTMLDivElement>(null);
  const callButton = useRef<HTMLButtonElement>(null);
  const messageButton = useRef<HTMLButtonElement>(null);
  const mailboxTrigger = useRef<HTMLButtonElement | null>(null);
  const paint = useRef<((calling: boolean) => void) | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "unavailable">("loading");
  const [mailbox, setMailbox] = useState<"record" | "listen" | null>(null);
  const calling = mailbox === "record";
  const callingRef = useRef(calling);

  function openMailbox(mode: "record" | "listen", source: string, trigger?: HTMLButtonElement) {
    mailboxTrigger.current = trigger ?? (mode === "record" ? callButton.current : messageButton.current);
    setMailbox(mode);
    void trackContactEvent(mode === "record" ? "voice_record_opened" : "voice_gallery_opened", { source });
  }

  function closeMailbox() {
    setMailbox(null);
    mailboxTrigger.current?.focus({ preventScroll: true });
  }

  useEffect(() => { callingRef.current = calling; paint.current?.(calling); }, [calling]);

  useEffect(() => {
    const host = viewport.current;
    if (!host) return;
    let disposed = false;
    let frame = 0;
    let renderer: WebGLRenderer | undefined;
    let model: Group | undefined;
    let resize: ResizeObserver | undefined;
    let release = () => {};
    const textures = new Set<Texture>();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let targetX = -0.07;
    let targetY = -0.28;
    let requestRender = () => {};

    function resetTilt() {
      targetX = -0.07;
      targetY = -0.28;
      requestRender();
    }

    function move(event: PointerEvent) {
      if (reducedMotion.matches || !finePointer.matches || event.pointerType !== "mouse") return;
      const bounds = host!.getBoundingClientRect();
      targetX = -0.07 + ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.09;
      targetY = -0.28 + ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.22;
      requestRender();
    }

    async function load() {
      try {
        const [THREE, { GLTFLoader }, { RoomEnvironment }] = await Promise.all([
          import("three"),
          import("three/addons/loaders/GLTFLoader.js"),
          import("three/addons/environments/RoomEnvironment.js"),
        ]);
        if (disposed) return;
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x000000, 0);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        renderer.domElement.setAttribute("aria-hidden", "true");
        host!.prepend(renderer.domElement);
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, 1, 0.01, 10);
        camera.position.set(0, 0, 0.37);
        const environment = new RoomEnvironment();
        const generator = new THREE.PMREMGenerator(renderer);
        const environmentMap = generator.fromScene(environment, 0.04);
        scene.environment = environmentMap.texture;
        environment.dispose();
        generator.dispose();
        release = () => environmentMap.dispose();
        scene.add(new THREE.HemisphereLight(0xffffff, 0xb4afa1, 3));
        const key = new THREE.DirectionalLight(0xfff9ed, 4);
        key.position.set(-1, 2, 3);
        scene.add(key);
        const portrait = new Image();
        portrait.src = "/images/me/me_Professional.jpeg";
        const [gltf] = await Promise.all([
          new GLTFLoader().loadAsync("/images/3d-Models/phone/iphone-contact.glb"),
          portrait.decode().catch(() => undefined),
        ]);
        model = gltf.scene;
        if (disposed) { disposeModel(); return; }
        const screen = document.createElement("canvas");
        screen.width = 900;
        screen.height = 1900;
        const texture = new THREE.CanvasTexture(screen);
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.flipY = false;
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
        textures.add(texture);
        model.traverse((object) => {
          if (!(object as Mesh).isMesh) return;
          const mesh = object as Mesh;
          const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          materials.forEach((material) => {
            const surface = material as MeshBasicMaterial;
            if (surface.map) {
              textures.add(surface.map);
              surface.map = texture;
              surface.toneMapped = false;
              surface.needsUpdate = true;
            }
          });
        });
        model.rotation.set(targetX, targetY, -0.085);
        scene.add(model);
        const callMesh = model.getObjectByName("Call_Button") as Mesh;
        const messageMesh = model.getObjectByName("Message_Button") as Mesh;
        if (!callMesh || !messageMesh) throw new Error("The phone model is missing its controls.");

        // Native controls follow the projected model geometry for pointer, touch and keyboard access.
        function placeControl(mesh: Mesh, element: HTMLElement | null) {
          if (!element || !renderer) return;
          mesh.geometry.computeBoundingBox();
          const box = mesh.geometry.boundingBox!;
          const points = [
            new THREE.Vector3(box.min.x, box.min.y, box.max.z),
            new THREE.Vector3(box.min.x, box.max.y, box.max.z),
            new THREE.Vector3(box.max.x, box.min.y, box.max.z),
            new THREE.Vector3(box.max.x, box.max.y, box.max.z),
          ].map((point) => point.applyMatrix4(mesh.matrixWorld).project(camera));
          const width = host!.clientWidth;
          const height = host!.clientHeight;
          const left = (Math.min(...points.map((p) => p.x)) + 1) * width / 2;
          const top = (1 - Math.max(...points.map((p) => p.y))) * height / 2;
          const right = (Math.max(...points.map((p) => p.x)) + 1) * width / 2;
          const bottom = (1 - Math.min(...points.map((p) => p.y))) * height / 2;
          Object.assign(element.style, {
            left: `${left - 4}px`, top: `${top - 4}px`,
            width: `${Math.max(right - left + 8, 44)}px`,
            height: `${Math.max(bottom - top + 8, 44)}px`,
          });
        }

        function render() {
          frame = 0;
          if (disposed || !model || !renderer) return;
          model.rotation.x = THREE.MathUtils.lerp(model.rotation.x, targetX, 0.16);
          model.rotation.y = THREE.MathUtils.lerp(model.rotation.y, targetY, 0.16);
          model.updateMatrixWorld(true);
          renderer.render(scene, camera);
          placeControl(callMesh, callButton.current);
          placeControl(messageMesh, messageButton.current);
          if (Math.abs(model.rotation.x - targetX) + Math.abs(model.rotation.y - targetY) > 0.0001) requestRender();
        }
        requestRender = () => { if (!frame && !disposed) frame = requestAnimationFrame(render); };
        paint.current = (active) => {
          drawPhoneScreen(screen, active, portrait.naturalWidth > 0 ? portrait : undefined);
          texture.needsUpdate = true;
          requestRender();
        };
        paint.current(callingRef.current);
        resize = new ResizeObserver(() => {
          if (!renderer || disposed) return;
          const width = host!.clientWidth;
          const height = host!.clientHeight;
          renderer.setSize(width, height);
          camera.aspect = width / height;
          camera.position.z = Math.max(0.37, 0.19 / camera.aspect);
          camera.updateProjectionMatrix();
          requestRender();
        });
        resize.observe(host!);
        setState("ready");
      } catch {
        if (!disposed) {
          setState("unavailable");
          renderer?.domElement.remove();
        }
      }
    }

    function disposeModel() {
      model?.traverse((object) => {
        const mesh = object as Mesh;
        if (!mesh.isMesh) return;
        mesh.geometry.dispose();
        const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        materials.forEach((material) => {
          const map = (material as MeshBasicMaterial).map;
          if (map) textures.add(map);
          material.dispose();
        });
      });
      textures.forEach((texture) => {
        const bitmap = texture.image;
        if (typeof ImageBitmap !== "undefined" && bitmap instanceof ImageBitmap) bitmap.close();
        texture.dispose();
      });
    }

    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", resetTilt);
    reducedMotion.addEventListener("change", resetTilt);
    void load();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resize?.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", resetTilt);
      reducedMotion.removeEventListener("change", resetTilt);
      paint.current = null;
      disposeModel();
      release();
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, []);

  return (
    <div className={styles.phoneExperience}>
    <figure className={styles.phoneFigure}>
      <div className={styles.modelViewport} ref={viewport} aria-busy={state === "loading"}>
        {state === "loading" && <p className={styles.modelFallback}>One moment. Your phone is loading…</p>}
        {state === "unavailable" && <div className={styles.modelFallback}><p>The 3D phone couldn’t load on this browser.</p><a href="mailto:matthew.mcdanieliv@gmail.com">Email Matthew instead ↗</a></div>}
        <div hidden={state !== "ready"}>
          <button ref={callButton} className={styles.screenControl} type="button" onClick={() => openMailbox("record", "phone")} aria-label="Record a voice message" aria-haspopup="dialog" aria-expanded={mailbox === "record"}><span className="sr-only">Record a voice message</span></button>
          <button ref={messageButton} className={styles.screenControl} type="button" onClick={() => openMailbox("listen", "phone")} aria-label="Play approved voice messages" aria-haspopup="dialog" aria-expanded={mailbox === "listen"}><span className="sr-only">Play approved voice messages</span></button>
        </div>
      </div>
      <figcaption className={styles.phoneCaption}>
        <span className={styles.phoneHint}>Call to record. Play to listen.</span>
        <p className={styles.phoneStatus}>Tap a button on the phone to get started.</p>
        <button className={styles.recordAction} type="button" onClick={(event) => openMailbox("record", "record_button", event.currentTarget)} aria-haspopup="dialog" aria-expanded={mailbox === "record"}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3" /><path d="M6 11v1a6 6 0 0 0 12 0v-1M12 18v3M9 21h6" /></svg>
          Record a message
          <span aria-hidden="true">↗</span>
        </button>
      </figcaption>
    </figure>
    {mailbox && <VoiceMailbox key={mailbox} mode={mailbox} onClose={closeMailbox} />}
    </div>
  );
}
