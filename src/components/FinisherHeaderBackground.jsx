import { useEffect } from "react";

const FinisherHeaderBackground = () => {
  useEffect(() => {
    if (window.FinisherHeader) {
      new window.FinisherHeader({
        selector: ".finisher-header",
        count: 10,
        size: {
          min: 900,
          max: 1500,
          pulse: 0,
        },
        speed: {
          x: { min: 0.1, max: 0.6 },
          y: { min: 0.1, max: 0.6 },
        },
        colors: {
          background: "#9138e5",
          particles: ["#000000", "#ffffff", "#2235e5", "#000000"],
        },
        blending: "overlay",
        opacity: {
          center: 0.5,
          edge: 0.05,
        },
        shapes: ["s", "c", "t"],
      });

      // Force canvas size to full screen
      const canvas = document.querySelector(".finisher-header canvas");
      if (canvas) {
        canvas.style.position = "fixed";
        canvas.style.top = "0";
        canvas.style.left = "0";
        canvas.style.width = "100vw";
        canvas.style.height = "100vh";
        canvas.style.zIndex = "-1";
      }
    }
  }, []);

  return (
    <div
      className="finisher-header"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -1,
        pointerEvents: "none",
      }}
    />
  );
};

export default FinisherHeaderBackground;
