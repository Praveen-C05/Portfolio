import { useEffect } from "react";

export const SceneCanvas = () => {
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("threejs-scene-ready"));
  }, []);

  return null;
};

export default SceneCanvas;
