import { useEffect, useState } from "react";
import PaperModel from "./PaperModel.jsx";

// A model that can be turned by dragging and taken apart with a slider.
function ModelViewer({ id, name, startTurn = -28, buildOnLoad = false }) {
  const [turn, setTurn] = useState(startTurn);
  const [apart, setApart] = useState(buildOnLoad ? 1 : 0);

  // Put the pieces together once when the page opens.
  useEffect(() => {
    if (!buildOnLoad) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setApart(0);
      return;
    }
    const start = performance.now();
    let frame;
    const step = (now) => {
      const progress = Math.min(1, Math.max(0, (now - start - 300) / 1600));
      setApart((1 - progress) ** 3);
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [buildOnLoad]);

  const handleDrag = (event) => {
    if (event.buttons === 1) {
      const { movementX } = event;
      setTurn((current) => ((current + movementX * 0.6 + 540) % 360) - 180);
    }
  };

  return (
    <div className="viewer">
      <div
        className="viewer-model"
        onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
        onPointerMove={handleDrag}
      >
        <PaperModel id={id} turn={turn} apart={apart} label={`${name} paper model`} />
      </div>
      <div className="viewer-controls">
        <label>
          Turn
          <input
            type="range"
            min="-180"
            max="180"
            value={Math.round(turn)}
            onChange={(event) => setTurn(Number(event.target.value))}
          />
        </label>
        <label>
          Take apart
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={apart}
            onChange={(event) => setApart(Number(event.target.value))}
          />
        </label>
      </div>
    </div>
  );
}

export default ModelViewer;
