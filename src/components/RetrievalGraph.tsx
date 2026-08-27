export default function RetrievalGraph() {
  const nodes = [
    { x: 40, y: 90, r: 5, delay: "0s" },
    { x: 130, y: 40, r: 4, delay: "0.4s" },
    { x: 220, y: 100, r: 6, delay: "0.8s" },
    { x: 160, y: 160, r: 4, delay: "1.2s" },
    { x: 260, y: 40, r: 4, delay: "1.6s" },
    { x: 60, y: 180, r: 4, delay: "2s" },
  ];

  const edges: [number, number][] = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [1, 4],
    [3, 5],
  ];

  return (
    <svg
      viewBox="0 0 300 220"
      role="img"
      aria-label="Abstract diagram representing a retrieval graph of connected nodes"
      className="h-auto w-full max-w-[280px] text-line"
    >
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}
      {nodes.map((n, i) => (
        <circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={n.r}
          className="fill-accent animate-pulseNode"
          style={{ animationDelay: n.delay }}
        />
      ))}
    </svg>
  );
}
