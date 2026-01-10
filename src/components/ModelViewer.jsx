import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import { OrbitControls, Environment, Stage } from "@react-three/drei";

// Model import
import { Monkey } from "../models/Monkey";
import { Sealion } from "../models/2024_byd_sealion_7";

const ModelViewer = () => {
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) setWebglSupported(false);
    } catch (error) {
      setWebglSupported(false);
    }
  }, []);

  if (!webglSupported) return <div>Your browser does not support WebGL.</div>;
  return (
    <Canvas
      camera={{ position: [0.1, 0.1, 5], fov: 20 }}
      gl={{
        antialias: true,
        preserveDrawingBuffer: "high-performance",
      }}
      style={{ width: "100%", height: "100%" }}
      onCreated={({ gl }) => {
        gl.getContext().canvas.addEventListener("webglcontextlost", (event) => {
          event.preventDefault();
          alert("WebGL context lost. Please reload the page.");
        });
      }}
    >
      <Suspense fallback={null}>
        <Stage environment="city" intensity={0.6}>
          {/* PUT ANY MODEL ON STAGE */}
          <Sealion />
        </Stage>
        {/* LIGHTING */}
        <Environment preset="city" />
        {/* CONTROLS: SCENE UX */}
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={1}
          minDistance={0}
          maxDistance={2}
          maxPolarAngle={Math.PI / 2 - 0.1}
        />
      </Suspense>
    </Canvas>
  );
};

export default ModelViewer;
