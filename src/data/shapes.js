// The 3D shapes of the paper models.
// A shape is a list of parts. A part has points [x, y, z] and faces.
// A face lists the numbers of its corner points and has a color.

const range = (count) => Array.from({ length: count }, (_, i) => i);

const flip = ([x, y, z]) => [-x, y, z];

const mirrorPart = ({ points, faces }) => ({ points: points.map(flip), faces });

// A solid made of rings stacked upwards, like a vase. Each ring is [radius, height].
const stack = (rings, sides, colors) => {
  const points = rings.flatMap(([radius, height]) =>
    range(sides).map((i) => {
      const angle = ((i + 0.5) / sides) * Math.PI * 2;
      return [Math.sin(angle) * radius, height, Math.cos(angle) * radius];
    })
  );
  const walls = range(rings.length - 1).flatMap((ring) =>
    range(sides).map((i) => {
      const next = (i + 1) % sides;
      const low = ring * sides;
      const high = low + sides;
      return { corners: [low + i, low + next, high + next, high + i], color: colors[ring] };
    })
  );
  const bottom = { corners: range(sides), color: colors[0] };
  const top = {
    corners: range(sides).map((i) => (rings.length - 1) * sides + i),
    color: colors[colors.length - 1],
  };
  return { points, faces: [...walls, bottom, top] };
};

const move = ({ points, faces }, [dx, dy, dz]) => ({
  points: points.map(([x, y, z]) => [x + dx, y + dy, z + dz]),
  faces,
});

// Four points joined into a pyramid. Used for ears and fins.
const pyramid = (points, color, frontColor = color) => ({
  points,
  faces: [
    { corners: [0, 1, 3], color: frontColor },
    { corners: [1, 2, 3], color },
    { corners: [2, 0, 3], color },
    { corners: [0, 1, 2], color },
  ],
});

// Two pyramids joined at the base. Used for long or round ears.
const longEar = ([low, a, b, c, high], color, frontColor) => ({
  points: [low, a, b, c, high],
  faces: [
    { corners: [0, 1, 2], color: frontColor },
    { corners: [4, 1, 2], color: frontColor },
    { corners: [0, 2, 3], color },
    { corners: [4, 2, 3], color },
    { corners: [0, 3, 1], color },
    { corners: [4, 3, 1], color },
  ],
});

// All animal heads share these faces. Only the points and colors differ.
// Points: 0 top, 1 upper side, 2 cheek, 3 brow, 4 middle brow, 5 nose side,
// 6 nose top, 7 nose bottom, 8 jaw, 9 chin, 10 back.
const headFaces = [
  { corners: [0, 1, 3], part: "fur" },
  { corners: [0, 3, 4], part: "fur" },
  { corners: [1, 2, 3], part: "fur" },
  { corners: [4, 3, 5], part: "bridge" },
  { corners: [4, 5, 6], part: "bridge" },
  { corners: [3, 2, 5], part: "cheek" },
  { corners: [2, 8, 5], part: "cheek" },
  { corners: [8, 7, 5], part: "cheek" },
  { corners: [8, 9, 7], part: "cheek" },
  { corners: [5, 7, 6], part: "nose" },
  { corners: [0, 10, 1], part: "fur" },
  { corners: [1, 10, 2], part: "fur" },
  { corners: [2, 10, 8], part: "fur" },
  { corners: [8, 10, 9], part: "fur" },
];

const head = (points, ear, colors) => {
  const half = {
    points,
    faces: headFaces.map(({ corners, part }) => ({ corners, color: colors[part] })),
  };
  // Both halves are one closed part, so join their points and faces.
  const both = {
    points: [...half.points, ...half.points.map(flip)],
    faces: [
      ...half.faces,
      ...half.faces.map(({ corners, color }) => ({
        corners: corners.map((corner) => corner + points.length),
        color,
      })),
    ],
  };
  return [both, ear, mirrorPart(ear)];
};

const fox = head(
  [
    [0, 0.72, 0.1], [0.62, 0.6, 0], [1.05, -0.1, -0.1], [0.32, 0.18, 0.7],
    [0, 0.3, 0.72], [0.13, -0.36, 1.4], [0, -0.28, 1.45], [0, -0.5, 1.35],
    [0.5, -0.52, 0.1], [0, -0.72, 0.25], [0, 0.1, -0.55],
  ],
  pyramid([[0.12, 0.64, 0.12], [0.74, 0.5, 0], [0.42, 0.5, -0.35], [0.74, 1.5, -0.05]], "#f26a21", "#40282a"),
  { fur: "#f26a21", bridge: "#ff8a3d", cheek: "#fff4e6", nose: "#40282a" }
);

const rabbit = head(
  [
    [0, 0.75, 0.15], [0.5, 0.6, 0.05], [0.78, -0.05, 0], [0.35, 0.2, 0.7],
    [0, 0.25, 0.82], [0.2, -0.25, 1], [0, -0.12, 1.08], [0, -0.42, 0.95],
    [0.5, -0.6, 0.2], [0, -0.72, 0.4], [0, 0, -0.6],
  ],
  longEar(
    [[0.24, 0.5, 0.05], [0.08, 1.3, 0.1], [0.62, 1.25, 0.05], [0.35, 1.3, -0.2], [0.5, 2.1, 0]],
    "#f4f1ff",
    "#ff9dbb"
  ),
  { fur: "#f4f1ff", bridge: "#ffffff", cheek: "#ffffff", nose: "#ff7fa6" }
);

const bear = head(
  [
    [0, 0.8, 0.15], [0.65, 0.62, 0], [1, -0.1, 0], [0.42, 0.2, 0.68],
    [0, 0.28, 0.8], [0.28, -0.2, 1.15], [0, -0.02, 1.2], [0, -0.5, 1.1],
    [0.68, -0.6, 0.15], [0, -0.78, 0.4], [0, 0, -0.65],
  ],
  longEar(
    [[0.6, 0.48, 0.05], [0.4, 0.9, 0.1], [1, 0.8, 0.05], [0.7, 0.85, -0.2], [0.76, 1.2, 0]],
    "#8b5636",
    "#e8bd8e"
  ),
  { fur: "#8b5636", bridge: "#a86d47", cheek: "#e8bd8e", nose: "#33201a" }
);

const whale = [
  {
    // The body is a stack laid on its side, with a flatter back.
    ...stack(
      [[0.12, -1.7], [0.42, -1], [0.85, -0.1], [0.88, 0.6], [0.4, 1.2]],
      8,
      ["#2667d9", "#2667d9", "#2f74ea", "#2f74ea"]
    ),
  },
].map(({ points, faces }) => ({
  points: points.map(([x, y, z]) => [x, z * 0.85, y]),
  faces: faces.map((face) => {
    const middle = face.corners.reduce((sum, corner) => sum + points[corner][2], 0) / face.corners.length;
    return middle < -0.3 ? { ...face, color: "#eaf4ff" } : face;
  }),
}));
const fluke = pyramid([[0, 0, -1.45], [0, 0.14, -1.6], [0, -0.05, -1.8], [0.85, 0.3, -2.1]], "#1f57bd");
const flipper = pyramid([[0.7, -0.3, 0.6], [0.72, -0.15, 0.2], [0.6, -0.45, 0.1], [1.45, -0.75, -0.15]], "#1f57bd");
whale.push(fluke, mirrorPart(fluke), flipper, mirrorPart(flipper));

const star = [
  {
    points: [
      ...range(10).map((i) => {
        const radius = i % 2 === 0 ? 1.3 : 0.56;
        const angle = (i * Math.PI) / 5;
        return [Math.sin(angle) * radius, Math.cos(angle) * radius, 0];
      }),
      [0, 0, 0.5],
      [0, 0, -0.5],
    ],
    faces: range(10).flatMap((i) => [
      { corners: [i, (i + 1) % 10, 10], color: i % 2 ? "#ffc21a" : "#ff9d0a" },
      { corners: [i, (i + 1) % 10, 11], color: i % 2 ? "#ffc21a" : "#ff9d0a" },
    ]),
  },
];

const heartEdge = [
  [0, 0.55], [0.42, 0.98], [0.92, 0.95], [1.22, 0.5], [1.05, -0.05],
  [0, -1.15], [-1.05, -0.05], [-1.22, 0.5], [-0.92, 0.95], [-0.42, 0.98],
];
const heartFront = [[0, 0.2], [0.45, 0.5], [0.72, 0.4], [0, -0.45], [-0.72, 0.4], [-0.45, 0.5]];
const heartFaces = [
  [0, 1, 11], [0, 11, 10], [1, 2, 11], [2, 12, 11], [2, 3, 12], [3, 4, 12],
  [4, 5, 13], [4, 13, 12], [5, 6, 13], [6, 14, 13], [6, 7, 14], [7, 8, 14],
  [8, 15, 14], [8, 9, 15], [9, 0, 15], [0, 10, 15], [10, 11, 12, 13], [10, 13, 14, 15],
];
const heart = [
  {
    points: [
      ...heartEdge.map(([x, y]) => [x, y, 0]),
      ...heartFront.map(([x, y]) => [x, y, 0.5]),
      ...heartFront.map(([x, y]) => [x, y, -0.5]),
    ],
    faces: heartFaces.flatMap((corners) => [
      { corners, color: "#e62e56" },
      { corners: corners.map((corner) => (corner > 9 ? corner + 6 : corner)), color: "#e62e56" },
    ]),
  },
];

const rocketFin = pyramid([[0.5, -0.1, 0.12], [0.5, -0.9, 0.12], [0.5, -0.6, -0.12], [1.25, -1.3, 0]], "#e62e56");
const turn = ({ points, faces }, angle) => ({
  points: points.map(([x, y, z]) => [
    x * Math.cos(angle) + z * Math.sin(angle),
    y,
    z * Math.cos(angle) - x * Math.sin(angle),
  ]),
  faces,
});
const rocket = [
  stack(
    [[0.34, -1.15], [0.58, -0.8], [0.62, 0.1], [0.46, 0.8], [0.02, 1.6]],
    6,
    ["#33415c", "#f5f7fb", "#6ec5ff", "#e62e56"]
  ),
  ...[0.5, 2.6, 4.7].map((angle) => turn(rocketFin, angle)),
];

const cactusArm = (height) => stack([[0.17, 0], [0.2, height * 0.6], [0.03, height]], 6, ["#38b06a", "#38b06a"]);
const cactus = [
  stack([[0.46, -1.35], [0.66, -0.6]], 6, ["#f26a21"]),
  stack([[0.4, -0.6], [0.48, 0.1], [0.42, 0.8], [0.03, 1.2]], 6, ["#2f9e5b", "#2f9e5b", "#2f9e5b"]),
  move(cactusArm(0.95), [0.78, 0.15, 0]),
  move(cactusArm(0.7), [-0.76, -0.15, 0]),
  pyramid([[0.3, 0.05, 0.12], [0.3, 0.4, 0.05], [0.3, 0.1, -0.15], [0.85, 0.2, 0]], "#2f9e5b"),
  pyramid([[-0.3, -0.3, 0.12], [-0.3, 0.1, 0.05], [-0.3, -0.2, -0.15], [-0.85, -0.1, 0]], "#2f9e5b"),
];

export const shapes = { fox, rabbit, bear, whale, star, heart, rocket, cactus };

export const countPieces = (id) =>
  shapes[id].reduce((total, part) => total + part.faces.length, 0);
