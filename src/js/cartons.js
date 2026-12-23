// The name in the hero, drawn as a stack of printed cartons on a pallet.
// Every carton is a front face plus a top and a side face pushed back by
// `depth`, lit from the upper left.

const KRAFT = { front: "#cf9c5c", top: "#e3b87d", side: "#a87437" };
const WHITE = { front: "#f7f5f0", top: "#ffffff", side: "#cbc8c0" };
const INK = "#1b1611";
const RED = "#dd2c1a";
const TAPE = { top: "#ea4a35", side: "#b02012" };

const pts = (...list) => list.map((p) => p.join(",")).join(" ");

const ThisWayUp = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M10 0 20 14H14V32H6V14H0Z M34 0 44 14H38V32H30V14H24Z M0 36H44V40H0Z" />
  </g>
);

const KeepDry = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M20 0C31 0 40 8 40 19 36 15 31 15 27 19 23 15 17 15 13 19 9 15 4 15 0 19 0 8 9 0 20 0Z" />
    <path
      d="M20 14V33a5 5 0 0 1-10 0"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
    />
  </g>
);

const Fragile = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0H26C27 12 23 20 15.500 22V35H23V40H3V35H10.500V22C3 20-1 12 0 0Z" />
  </g>
);

const Carton = ({ box, depth, order }) => {
  const { x, y, w, h, word, size, width, white, notes, marks } = box;
  const [dx, dy] = depth;
  const skin = white ? WHITE : KRAFT;
  const print = white ? RED : INK;
  const pad = Math.min(w * 0.045, 28);
  const at = (px, py, back) => [px + dx * back, py - dy * back];
  const small = 20;

  return (
    <g className="carton" style={{ animationDelay: `${order * 0.13}s` }}>
      <polygon
        fill={skin.top}
        points={pts([x, y], at(x, y, 1), at(x + w, y, 1), [x + w, y])}
      />
      <polygon
        fill={skin.side}
        points={pts([x + w, y], at(x + w, y, 1), at(x + w, y + h, 1), [
          x + w,
          y + h,
        ])}
      />
      <polygon
        fill={TAPE.top}
        points={pts(
          at(x, y, 0.36),
          at(x, y, 0.64),
          at(x + w, y, 0.64),
          at(x + w, y, 0.36),
        )}
      />
      <polygon
        fill={TAPE.side}
        points={pts(
          at(x + w, y, 0.36),
          at(x + w, y, 0.64),
          at(x + w, y + h * 0.3, 0.64),
          at(x + w, y + h * 0.3, 0.36),
        )}
      />
      <rect x={x} y={y} width={w} height={h} fill={skin.front} />
      <rect x={x} y={y} width={w} height={h * 0.012} fill={skin.top} />
      <g fill={print} color={print}>
        <text
          x={x + pad}
          y={y + h - pad * 0.95}
          textLength={w - pad * 2}
          lengthAdjust="spacingAndGlyphs"
          style={{ fontSize: size, fontStretch: `${width}%` }}
          className="carton-word"
        >
          {word}
        </text>
        {notes &&
          notes.map((line, i) => (
            <text
              key={line}
              x={x + pad}
              y={y + pad * 0.7 + small * (1 + i * 1.25)}
              style={{ fontSize: small }}
              className="carton-note"
            >
              {line}
            </text>
          ))}
        {marks && (
          <>
            <ThisWayUp x={x + w - pad - 44} y={y + pad * 0.75} s={1} />
            {marks > 1 && (
              <KeepDry x={x + w - pad - 104} y={y + pad * 0.75} s={1} />
            )}
            {marks > 2 && (
              <Fragile x={x + w - pad - 150} y={y + pad * 0.75} s={1} />
            )}
          </>
        )}
      </g>
    </g>
  );
};

const Pallet = ({ x, y, w, h, depth }) => {
  const [dx, dy] = depth;
  const board = h * 0.3;
  const foot = w * 0.09;
  return (
    <g>
      <polygon
        fill="#e6bd82"
        points={pts([x, y], [x + dx, y - dy], [x + w + dx, y - dy], [x + w, y])}
      />
      <polygon
        fill="#3a2a18"
        points={pts(
          [x, y + board],
          [x + w, y + board],
          [x + w + dx, y + board - dy],
          [x + w + dx, y + h - dy],
          [x + w, y + h],
          [x, y + h],
        )}
      />
      {[0, (w - foot) / 2, w - foot].map((fx) => (
        <rect
          key={fx}
          x={x + fx}
          y={y + board}
          width={foot}
          height={h - board}
          fill="#b98748"
        />
      ))}
      <polygon
        fill="#8a5e2c"
        points={pts(
          [x + w, y],
          [x + w + dx, y - dy],
          [x + w + dx, y - dy + board],
          [x + w, y + board],
        )}
      />
      <rect x={x} y={y} width={w} height={board} fill="#d9ab6c" />
      <rect
        x={x}
        y={y + h - board * 0.7}
        width={w}
        height={board * 0.7}
        fill="#d9ab6c"
      />
    </g>
  );
};

const wide = {
  view: "0 0 1240 590",
  depth: [66, 38],
  pallet: { x: 6, y: 544, w: 1162, h: 46 },
  boxes: [
    {
      word: "PRASATIAWAN",
      x: 16,
      y: 286,
      w: 1142,
      h: 258,
      size: 218,
      width: 98,
      marks: 3,
      notes: ["PT Indofood Fortuna Makmur, Grogol Sales Point, West Jakarta"],
    },
    {
      word: "RENDI",
      x: 58,
      y: 48,
      w: 610,
      h: 238,
      size: 192,
      width: 112,
      marks: 2,
      notes: ["Area Sales Promotion", "Representative"],
    },
    {
      word: "EKO",
      x: 716,
      y: 88,
      w: 372,
      h: 198,
      size: 160,
      width: 116,
      white: true,
      marks: 1,
      notes: ["Computer Science,", "Universitas Lampung"],
    },
  ],
};

const tall = {
  view: "0 0 360 408",
  depth: [24, 14],
  pallet: { x: 0, y: 386, w: 334, h: 22 },
  boxes: [
    { word: "PRASATIAWAN", x: 4, y: 266, w: 326, h: 120, size: 118, width: 66 },
    {
      word: "EKO",
      x: 62,
      y: 146,
      w: 252,
      h: 120,
      size: 126,
      width: 105,
      white: true,
    },
    { word: "RENDI", x: 14, y: 16, w: 276, h: 130, size: 132, width: 80 },
  ],
};

const Stack = ({ layout, className }) => (
  <svg
    viewBox={layout.view}
    className={className}
    preserveAspectRatio="xMidYMax meet"
    aria-hidden="true"
  >
    <Pallet {...layout.pallet} depth={layout.depth} />
    {layout.boxes.map((box, i) => (
      <Carton key={box.word} box={box} depth={layout.depth} order={i} />
    ))}
  </svg>
);

const Cartons = () => (
  <>
    <Stack layout={wide} className="stack-wide" />
    <Stack layout={tall} className="stack-tall" />
  </>
);

export default Cartons;
