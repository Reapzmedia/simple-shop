import { shapes } from "../data/shapes.js";

const SIZE = 300;

const subtract = (a, b) => a.map((value, i) => value - b[i]);
const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
const average = (points) => [0, 1, 2].map((i) => points.reduce((sum, p) => sum + p[i], 0) / points.length);

// The direction a face points in.
const getNormal = ([p, q, r]) => {
  const [ax, ay, az] = subtract(q, p);
  const [bx, by, bz] = subtract(r, p);
  const normal = [ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx];
  const length = Math.hypot(...normal);
  return normal.map((value) => value / length);
};

const rotate = ([x, y, z], turn, tilt) => {
  const a = (turn * Math.PI) / 180;
  const b = (tilt * Math.PI) / 180;
  const x1 = x * Math.cos(a) + z * Math.sin(a);
  const z1 = z * Math.cos(a) - x * Math.sin(a);
  return [x1, y * Math.cos(b) - z1 * Math.sin(b), y * Math.sin(b) + z1 * Math.cos(b)];
};

const shade = (color, light) => {
  const parts = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
  return `rgb(${parts.map((part) => Math.min(255, Math.round(part * light))).join(",")})`;
};

// Draws a paper model as SVG. "apart" moves every piece outwards: 0 is built, 1 is in pieces.
function PaperModel({ id, turn = -28, tilt = 12, apart = 0, label }) {
  const parts = shapes[id];

  // Find the middle and the size of the model so that it fits the picture.
  const allPoints = parts.flatMap((part) => part.points);
  const middle = [0, 1, 2].map((i) => {
    const values = allPoints.map((point) => point[i]);
    return (Math.min(...values) + Math.max(...values)) / 2;
  });
  const radius = Math.max(...allPoints.map((point) => Math.hypot(...subtract(point, middle))));
  const scale = (SIZE * 0.47) / radius;

  const faces = parts
    .flatMap(({ points, faces: partFaces }) => {
      const partCenter = average(points);
      return partFaces.map(({ corners, color }) => {
        const facePoints = corners.map((corner) => points[corner]);
        const center = average(facePoints);
        let normal = getNormal(facePoints);
        if (dot(normal, subtract(center, partCenter)) < 0) {
          normal = normal.map((value) => -value);
        }
        const moved = facePoints.map((point) =>
          subtract(point, middle).map(
            (value, i) => value + (normal[i] * 0.45 + (center[i] - middle[i]) * 0.55) * apart
          )
        );
        const turned = moved.map((point) => rotate(point, turn, tilt));
        return { turned, color, normal: rotate(normal, turn, tilt), depth: average(turned)[2] };
      });
    })
    // Hide the pieces at the back while the model is closed.
    .filter(({ normal }) => apart > 0.02 || normal[2] > 0)
    // Draw the far pieces first.
    .sort((a, b) => a.depth - b.depth);

  return (
    <svg className="paper-model" viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={label}>
      {faces.map(({ turned, color, normal }, index) => {
        const light = 0.78 + 0.3 * Math.max(-0.6, dot(normal, [-0.45, 0.7, 0.55]));
        const corners = turned.map(([x, y]) => `${SIZE / 2 + x * scale},${SIZE / 2 - y * scale}`);
        const fill = shade(color, light);
        return (
          <polygon key={index} points={corners.join(" ")} fill={fill} stroke={shade(color, light * 1.08)} strokeWidth="0.8" strokeLinejoin="round" />
        );
      })}
    </svg>
  );
}

export default PaperModel;
