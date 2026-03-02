import React, { useEffect, useRef, useState } from 'react';

const MAX_LEAVES = 42;

function CursorLeaves() {
  const [leaves, setLeaves] = useState([]);
  const idRef = useRef(0);
  const lastEmitRef = useRef(0);

  useEffect(() => {
    const emitLeaf = (x, y) => {
      const now = Date.now();
      if (now - lastEmitRef.current < 70) return;
      lastEmitRef.current = now;

      const size = 11 + Math.random() * 14;
      const duration = 2600 + Math.random() * 1800;
      const yellow = Math.random() < 0.28;
      const leaf = {
        id: idRef.current++,
        x,
        y,
        size,
        duration,
        drift: (Math.random() - 0.5) * 60,
        rotate: (Math.random() - 0.5) * 70,
        color: yellow ? 'leaf-yellow' : 'leaf-green',
      };

      setLeaves((prev) => {
        const next = [...prev, leaf];
        return next.slice(-MAX_LEAVES);
      });

      window.setTimeout(() => {
        setLeaves((prev) => prev.filter((item) => item.id !== leaf.id));
      }, duration + 220);
    };

    const onPointerMove = (event) => emitLeaf(event.clientX, event.clientY);
    const onTouchMove = (event) => {
      const touch = event.touches?.[0];
      if (touch) emitLeaf(touch.clientX, touch.clientY);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  return (
    <div className="cursor-leaf-layer" aria-hidden="true">
      {leaves.map((leaf) => (
        <span
          key={leaf.id}
          className={`cursor-leaf ${leaf.color}`}
          style={{
            left: `${leaf.x}px`,
            top: `${leaf.y}px`,
            width: `${leaf.size}px`,
            height: `${leaf.size * 0.72}px`,
            '--fall-duration': `${leaf.duration}ms`,
            '--leaf-drift': `${leaf.drift}px`,
            '--leaf-rotate': `${leaf.rotate}deg`,
          }}
        />
      ))}
    </div>
  );
}

export default CursorLeaves;
