// A quiet still life of plain cartons, lit from the left.

const boxes = [
  // x, y, width, height, front, top, side
  [118, 196, 118, 226, "#8b989d", "#a3aeb1", "#717e83"],
  [250, 262, 128, 160, "#c4a893", "#d5bdab", "#a78b77"],
  [172, 330, 122, 118, "#ece9e2", "#f7f5f1", "#cbc7bd"],
];

const DX = 26;
const DY = 13;

const StillLife = () => (
  <svg
    className="still-life"
    viewBox="0 0 480 560"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="1" y2="0.6">
        <stop offset="0" stopColor="#e6e6e1" />
        <stop offset="1" stopColor="#d3d4ce" />
      </linearGradient>
      <linearGradient id="table" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#c9c8c0" />
        <stop offset="1" stopColor="#b9b8af" />
      </linearGradient>
      <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#5d5c54" stopOpacity="0.42" />
        <stop offset="1" stopColor="#5d5c54" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="turn" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#fff" stopOpacity="0.13" />
        <stop offset="1" stopColor="#3c3a33" stopOpacity="0.09" />
      </linearGradient>
    </defs>
    <rect width="480" height="560" fill="url(#wall)" />
    <rect y="388" width="480" height="172" fill="url(#table)" />
    {boxes.map(([x, y, w, h, front, top, side]) => {
      const r = x + w;
      const b = y + h;
      return (
        <g key={x}>
          {x !== 118 && (
            <polygon
              fill="url(#shade)"
              points={`${r},${b} ${r + DX},${b - DY} ${r + 150},${b + 6} ${
                r + 118
              },${b + 20}`}
            />
          )}
          <polygon
            fill={top}
            points={`${x},${y} ${x + DX},${y - DY} ${r + DX},${y - DY} ${r},${y}`}
          />
          <polygon
            fill={side}
            points={`${r},${y} ${r + DX},${y - DY} ${r + DX},${b - DY} ${r},${b}`}
          />
          <rect x={x} y={y} width={w} height={h} fill={front} />
          <rect x={x} y={y} width={w} height={h} fill="url(#turn)" />
          <polygon
            fill={top}
            opacity="0.75"
            points={`${x + w / 2 - 7},${y} ${x + w / 2 + 7},${y} ${x + w / 2 + 7},${y + 30} ${x + w / 2 - 7},${y + 30}`}
          />
          <polygon
            fill={side}
            opacity="0.4"
            points={`${x + w / 2 - 7},${y} ${x + w / 2 + 7},${y} ${x + w / 2 + 7 + DX},${y - DY} ${x + w / 2 - 7 + DX},${y - DY}`}
          />
        </g>
      );
    })}
  </svg>
);

export default StillLife;
