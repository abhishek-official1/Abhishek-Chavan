"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";
const motionChange = "portfolio-3d-motion-change";
let paused = false;

function subscribe(notify: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", notify);
  window.addEventListener(motionChange, notify);
  return () => {
    query.removeEventListener("change", notify);
    window.removeEventListener(motionChange, notify);
  };
}

function getMotion() {
  if (window.matchMedia(motionQuery).matches) return "reduced";
  return paused ? "paused" : "playing";
}

export function useSceneMotion() {
  return useSyncExternalStore(subscribe, getMotion, () => "paused");
}

export function useSceneVisibility(ref: RefObject<HTMLElement | null>) {
  const [visibility, setVisibility] = useState({ visible: false, seen: false });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting;
      setVisibility((current) => current.visible === visible ? current : { visible, seen: current.seen || visible });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return visibility;
}

export function SceneMotionToggle() {
  const motion = useSceneMotion();

  if (motion === "reduced") return null;

  const playing = motion === "playing";
  const label = playing ? "Pause 3D motion" : "Resume 3D motion";

  return (
    <button
      className="scene-motion-toggle"
      type="button"
      aria-label={label}
      title={label}
      onClick={() => {
        paused = playing;
        window.dispatchEvent(new Event(motionChange));
      }}
    >
      {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
    </button>
  );
}
