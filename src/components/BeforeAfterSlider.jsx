import { useCallback, useRef, useState } from "react";

export default function BeforeAfterSlider({ before, after }) {
  const [position, setPosition] = useState(50);
  const frameRef = useRef(null);
  const draggingRef = useRef(false);

  const updatePosition = useCallback((clientX) => {
    const frame = frameRef.current;
    if (!frame) return;
    const bounds = frame.getBoundingClientRect();
    const next = ((clientX - bounds.left) / bounds.width) * 100;
    setPosition(Math.max(0, Math.min(100, next)));
  }, []);

  const onPointerDown = (event) => {
    draggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updatePosition(event.clientX);
  };

  const onPointerMove = (event) => {
    if (draggingRef.current) updatePosition(event.clientX);
  };

  const onPointerUp = (event) => {
    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      setPosition((value) => Math.max(0, Math.min(100, value + (event.key === "ArrowRight" ? 5 : -5))));
    }
    if (event.key === "Home") setPosition(0);
    if (event.key === "End") setPosition(100);
  };

  return (
    <figure className="before-after" aria-label="Comparateur interactif avant après">
      <div
        ref={frameRef}
        className="before-after-frame"
        role="slider"
        tabIndex="0"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={Math.round(position)}
        aria-label="Position du comparateur avant après"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        <img className="before-after-image" src={after} alt="Illustration après nettoyage" draggable="false" />
        <div className="before-after-before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <img className="before-after-image" src={before} alt="Illustration avant nettoyage" draggable="false" />
        </div>
        <span className="before-after-label before-after-label-left">Avant</span>
        <span className="before-after-label before-after-label-right">Après</span>
        <span className="before-after-divider" style={{ left: `${position}%` }} aria-hidden="true">
          <span className="before-after-handle"><i>‹</i><i>›</i></span>
        </span>
        <span className="before-after-illustration">Illustration avant/après</span>
      </div>
    </figure>
  );
}
