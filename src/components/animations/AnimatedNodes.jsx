import { Circle } from "react-konva";
import { useEffect, useState } from "react";

function AnimatedNode({ x, y, color, stroke, strokeWidth }) {
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => setScale(1), 50);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <Circle
      onMouseEnter={(e) => {
        e.target.scale({ x: 1.3, y: 1.3 });
        e.target.getStage().container().style.cursor = "pointer";
      }}
      onMouseLeave={(e) => {
        e.target.scale({ x: 1, y: 1 });
        e.target.getStage().container().style.cursor = "default";
      }}
      x={x}
      y={y}
      radius={12}
      fill={color}
      scaleX={scale}
      scaleY={scale}
      draggable={false}
      stroke={stroke}
      strokeWidth={strokeWidth}
      shadowColor={color}
      shadowBlur={8}
      shadowOpacity={0.4}
    />
  );
}

export default AnimatedNode;
