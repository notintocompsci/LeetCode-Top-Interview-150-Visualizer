import type { Edge, Step } from "../steps";

type Point = { x: number; y: number };
type DrawnEdge = { edge: Edge; pending: boolean; parallelIndex: number };

function nodePoints(count: number): Point[] {
  return Array.from({ length: count }, (_, index) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / count;

    return {
      x: 240 + (count === 1 ? 0 : 130 * Math.cos(angle)),
      y: 200 + (count === 1 ? 0 : 130 * Math.sin(angle)),
    };
  });
}

function edgeGeometry(from: Point, to: Point, bend: number) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy);
  const unitX = dx / length;
  const unitY = dy / length;
  const normalX = -unitY;
  const normalY = unitX;
  const startX = from.x + unitX * 25;
  const startY = from.y + unitY * 25;
  const endX = to.x - unitX * 29;
  const endY = to.y - unitY * 29;
  const controlX = (from.x + to.x) / 2 + normalX * bend;
  const controlY = (from.y + to.y) / 2 + normalY * bend;

  return {
    path: `M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`,
    labelX: (startX + 2 * controlX + endX) / 4,
    labelY: (startY + 2 * controlY + endY) / 4,
  };
}

function graphEdges(step: Step): DrawnEdge[] {
  const counts = new Map<string, number>();
  const edges: DrawnEdge[] = [];

  for (const [index, outgoing] of step.graph.entries()) {
    for (const [neighbor, weight] of outgoing) {
      const key = `${index + 1}-${neighbor}`;
      const parallelIndex = counts.get(key) ?? 0;
      counts.set(key, parallelIndex + 1);
      edges.push({
        edge: [index + 1, neighbor, weight],
        pending: false,
        parallelIndex,
      });
    }
  }

  if (
    step.activeEdge &&
    !edges.some(({ edge }) =>
      edge.every((value, index) => value === step.activeEdge?.[index]),
    )
  ) {
    const [from, to] = step.activeEdge;
    edges.push({
      edge: step.activeEdge,
      pending: true,
      parallelIndex: counts.get(`${from}-${to}`) ?? 0,
    });
  }

  return edges;
}

export function NetworkGraph({ step, source }: { step: Step; source: number }) {
  const points = nodePoints(step.graph.length);
  const edges = graphEdges(step);

  return (
    <svg
      viewBox="0 0 480 400"
      className="mx-auto w-full max-w-[480px]"
      role="img"
      aria-label={`Directed network with ${points.length} nodes and ${edges.filter(({ pending }) => !pending).length} edges. Source node ${source}.${step.activeEdge ? ` Active edge ${step.activeEdge[0]} to ${step.activeEdge[1]}, weight ${step.activeEdge[2]}.` : ""}`}
    >
      <defs>
        <marker
          id="network-arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#737373" />
        </marker>
        <marker
          id="network-arrow-active"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#fbbf24" />
        </marker>
      </defs>

      {edges.map(({ edge, pending, parallelIndex }, index) => {
        const [from, to, weight] = edge;
        const active =
          step.activeEdge?.every(
            (value, position) => value === edge[position],
          ) ?? false;
        const fromPoint = points[from - 1];
        const toPoint = points[to - 1];
        const geometry =
          from === to
            ? {
                path: `M ${fromPoint.x + 15} ${fromPoint.y - 18} C ${fromPoint.x + 53} ${fromPoint.y - 77 - parallelIndex * 15} ${fromPoint.x - 53} ${fromPoint.y - 77 - parallelIndex * 15} ${fromPoint.x - 15} ${fromPoint.y - 18}`,
                labelX: fromPoint.x,
                labelY: fromPoint.y - 69 - parallelIndex * 15,
              }
            : edgeGeometry(fromPoint, toPoint, 28 + parallelIndex * 28);

        return (
          <g key={`${from}-${to}-${weight}-${index}`}>
            <path
              d={geometry.path}
              fill="none"
              stroke={active ? "#fbbf24" : "#737373"}
              strokeWidth={active ? 3 : 1.7}
              strokeDasharray={pending ? "5 4" : undefined}
              markerEnd={
                active ? "url(#network-arrow-active)" : "url(#network-arrow)"
              }
            />
            <rect
              x={geometry.labelX - 14}
              y={geometry.labelY - 11}
              width="28"
              height="21"
              rx="6"
              fill="#171717"
              stroke={active ? "#fbbf24" : "#525252"}
            />
            <text
              x={geometry.labelX}
              y={geometry.labelY + 4}
              textAnchor="middle"
              fill={active ? "#fde68a" : "#d4d4d4"}
              fontFamily="monospace"
              fontSize="12"
            >
              {weight}
            </text>
          </g>
        );
      })}

      {points.map((point, index) => {
        const node = index + 1;
        const current = step.currentNode === node;
        const neighbor = step.neighbor === node;
        const reached = step.distances[index] !== Infinity;

        return (
          <g key={node}>
            <circle
              cx={point.x}
              cy={point.y}
              r="24"
              fill={
                current
                  ? "#0c4a6e"
                  : neighbor
                    ? "#78350f"
                    : reached
                      ? "#3b275f"
                      : "#262626"
              }
              stroke={
                current
                  ? "#38bdf8"
                  : neighbor
                    ? "#fbbf24"
                    : node === source
                      ? "#c4b5fd"
                      : reached
                        ? "#a78bfa"
                        : "#737373"
              }
              strokeWidth={node === source ? 3 : 2}
            />
            <text
              x={point.x}
              y={point.y + 5}
              textAnchor="middle"
              fill="white"
              fontFamily="monospace"
              fontSize="16"
            >
              {node}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
