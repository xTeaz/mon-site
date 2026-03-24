import { useReducedMotion } from 'framer-motion';
import { startTransition, useEffect, useRef, useState } from 'react';
import {
  AmbientLight,
  Box3,
  DirectionalLight,
  Group,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three';
import { classes } from '~/utils/style';
import {
  cleanRenderer,
  cleanScene,
  modelLoader,
  removeLights,
} from '~/utils/three';
import styles from './object-scene.module.css';

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export const ObjectScene = ({
  modelUrl,
  alt,
  poster,
  scrollRange = 220,
  mouseReactive = true,
  className,
}) => {
  const [status, setStatus] = useState('loading');
  const reduceMotion = useReducedMotion();
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const animatedGroupRef = useRef(null);
  const lightsRef = useRef([]);
  const progressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(0);

  const renderFrame = () => {
    if (
      !rendererRef.current ||
      !cameraRef.current ||
      !sceneRef.current ||
      !animatedGroupRef.current
    ) {
      return;
    }

    const progress = progressRef.current;
    const pointer = pointerRef.current;

    animatedGroupRef.current.rotation.x = -0.18 + progress * 0.28 + pointer.y * 0.18;
    animatedGroupRef.current.rotation.y = -0.35 + progress * Math.PI * 1.1 + pointer.x * 0.28;
    animatedGroupRef.current.position.y = 0.22 - progress * 0.44;
    animatedGroupRef.current.scale.setScalar(0.96 + progress * 0.12);

    rendererRef.current.render(sceneRef.current, cameraRef.current);
  };

  useEffect(() => {
    if (reduceMotion) {
      startTransition(() => {
        setStatus('fallback');
      });
      return;
    }

    let mounted = true;
    let scene;
    let camera;
    let renderer;
    let animatedGroup;
    let modelGroup;

    const updateProgress = () => {
      if (!rootRef.current) return;

      const rect = rootRef.current.getBoundingClientRect();
      const travelDistance = Math.max(1, rect.height - window.innerHeight);
      progressRef.current = clamp(-rect.top / travelDistance, 0, 1);
      renderFrame();
    };

    const queueProgressUpdate = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateProgress);
    };

    const resizeScene = () => {
      if (!stageRef.current || !rendererRef.current || !cameraRef.current) return;

      const { clientWidth, clientHeight } = stageRef.current;
      rendererRef.current.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      rendererRef.current.setSize(clientWidth, clientHeight);
      cameraRef.current.aspect = clientWidth / clientHeight;
      cameraRef.current.updateProjectionMatrix();
      renderFrame();
    };

    const loadModel = async () => {
      try {
        renderer = new WebGLRenderer({
          canvas: canvasRef.current,
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
          failIfMajorPerformanceCaveat: true,
        });

        scene = new Scene();
        camera = new PerspectiveCamera(34, 1, 0.1, 100);
        camera.position.set(0, 0.1, 5.4);

        animatedGroup = new Group();
        modelGroup = new Group();
        animatedGroup.add(modelGroup);
        scene.add(animatedGroup);

        const ambientLight = new AmbientLight(0xffffff, 1.25);
        const keyLight = new DirectionalLight(0xffffff, 1.65);
        const rimLight = new DirectionalLight(0xffffff, 0.75);

        keyLight.position.set(2.6, 1.8, 3.2);
        rimLight.position.set(-2.8, -1.6, 2.2);

        lightsRef.current = [ambientLight, keyLight, rimLight];
        lightsRef.current.forEach(light => scene.add(light));

        sceneRef.current = scene;
        cameraRef.current = camera;
        rendererRef.current = renderer;
        animatedGroupRef.current = animatedGroup;

        const gltf = await modelLoader.loadAsync(modelUrl);

        if (!mounted) return;

        const object = gltf.scene;
        const box = new Box3().setFromObject(object);
        const center = box.getCenter(new Vector3());
        const size = box.getSize(new Vector3());
        const maxAxis = Math.max(size.x, size.y, size.z) || 1;
        const baseScale = 2.35 / maxAxis;

        object.position.sub(center);
        object.scale.setScalar(baseScale);
        modelGroup.add(object);

        resizeScene();
        queueProgressUpdate();
        startTransition(() => {
          setStatus('ready');
        });
      } catch {
        if (!mounted) return;

        cleanScene(scene);
        if (renderer) {
          cleanRenderer(renderer);
        }
        removeLights(lightsRef.current);
        lightsRef.current = [];
        startTransition(() => {
          setStatus('fallback');
        });
      }
    };

    loadModel();

    window.addEventListener('scroll', queueProgressUpdate, { passive: true });
    window.addEventListener('resize', resizeScene);

    return () => {
      mounted = false;
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('scroll', queueProgressUpdate);
      window.removeEventListener('resize', resizeScene);
      removeLights(lightsRef.current);
      cleanScene(sceneRef.current);
      if (rendererRef.current) {
        cleanRenderer(rendererRef.current);
      }
      sceneRef.current = null;
      cameraRef.current = null;
      rendererRef.current = null;
      animatedGroupRef.current = null;
      lightsRef.current = [];
    };
  }, [modelUrl, reduceMotion]);

  const handlePointerMove = event => {
    if (!mouseReactive || reduceMotion || event.pointerType !== 'mouse' || !stageRef.current) {
      return;
    }

    const rect = stageRef.current.getBoundingClientRect();
    const x = clamp((event.clientX - rect.left) / rect.width, 0, 1);
    const y = clamp((event.clientY - rect.top) / rect.height, 0, 1);

    pointerRef.current = {
      x: (x - 0.5) * 2,
      y: (y - 0.5) * 2,
    };

    stageRef.current.style.setProperty('--pointer-x', `${x * 100}%`);
    stageRef.current.style.setProperty('--pointer-y', `${y * 100}%`);

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      renderFrame();
    });
  };

  const handlePointerLeave = () => {
    if (!stageRef.current) return;

    pointerRef.current = { x: 0, y: 0 };
    stageRef.current.style.setProperty('--pointer-x', '50%');
    stageRef.current.style.setProperty('--pointer-y', '50%');
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      renderFrame();
    });
  };

  return (
    <div
      className={classes(styles.root, className)}
      data-status={status}
      style={{ '--scroll-range': scrollRange }}
      ref={rootRef}
    >
      {/* Debut ajout Oryzo : la scene est rendue seulement sur scroll/pointer
      pour garder une interaction lisible sans boucle d'animation permanente. */}
      <div
        className={styles.stage}
        ref={stageRef}
        role="img"
        aria-label={alt}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <canvas className={styles.canvas} ref={canvasRef} />
        <div className={styles.glow} aria-hidden />
        <img
          className={styles.poster}
          src={poster}
          alt=""
          role="presentation"
          loading="lazy"
          decoding="async"
        />
      </div>
      {/* Fin ajout Oryzo */}
    </div>
  );
};
