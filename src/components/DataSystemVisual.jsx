import { motion, useReducedMotion } from "framer-motion";

const nodes = [
  {
    id: "etl",
    label: "Spark ETL",
    detail: "3M+ rows",
    x: 18,
    y: 28,
    fillClass: "fill-pine",
    textClass: "fill-pearl",
  },
  {
    id: "dbx",
    label: "Databricks",
    detail: "Customer 360",
    x: 50,
    y: 18,
    fillClass: "fill-[url(#gradient-moss)]",
    textClass: "fill-pearl",
  },
  {
    id: "rag",
    label: "RAG",
    detail: "-60% research",
    x: 78,
    y: 48,
    fillClass: "fill-[url(#gradient-clay)]",
    textClass: "fill-pearl",
  },
  {
    id: "ml",
    label: "ML",
    detail: "+45% accuracy",
    x: 30,
    y: 66,
    fillClass: "fill-ink",
    textClass: "fill-pearl",
  },
  {
    id: "bi",
    label: "Tableau",
    detail: "KPI insights",
    x: 62,
    y: 74,
    fillClass: "fill-pearl",
    textClass: "fill-ink",
    detailPlacement: "below",
  },
];

const links = [
  ["etl", "dbx"],
  ["dbx", "rag"],
  ["dbx", "ml"],
  ["ml", "bi"],
  ["rag", "bi"],
];

const stats = [
  { value: "8+", label: "Sources" },
  { value: "<10s", label: "Latency" },
  { value: "20%", label: "SQL saved" },
];

const nodeById = Object.fromEntries(nodes.map((node) => [node.id, node]));

const nodeStagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
};

const nodePop = {
  hidden: { opacity: 0, scale: 0.85 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export default function DataSystemVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-lg border border-moss/15 bg-pearl p-5 shadow-soft sm:p-6"
    >
      <div className="data-grid absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_54%_18%,rgba(47,93,80,0.13),transparent_25%),radial-gradient(circle_at_22%_72%,rgba(182,106,60,0.12),transparent_24%)]" />

      <div className="relative rounded-md border border-moss/15 bg-white/90 px-4 py-3 shadow-sm backdrop-blur">
        <p className="text-xs font-semibold uppercase text-moss">Data + AI System</p>
        <p className="mt-1 text-sm font-semibold text-ink">
          From pipelines to governed answers
        </p>
      </div>

      <div className="relative mt-5 h-[21rem] overflow-hidden rounded-lg border border-moss/10 bg-white/35 sm:h-[22rem]">
        <svg className="h-full w-full" viewBox="0 0 100 100" role="img">
          <defs>
            <filter id="node-shadow" x="-60%" y="-60%" width="220%" height="220%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.18" />
            </filter>
            <filter id="node-glow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="3.2" />
            </filter>
            <linearGradient id="gradient-moss" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2f5d50" />
              <stop offset="100%" stopColor="#12362f" />
            </linearGradient>
            <linearGradient id="gradient-clay" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c47a4d" />
              <stop offset="100%" stopColor="#b66a3c" />
            </linearGradient>
          </defs>

          {links.map(([from, to]) => {
            const start = nodeById[from];
            const end = nodeById[to];

            return (
              <motion.line
                key={`${from}-${to}`}
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                className="stroke-moss/35"
                strokeWidth="0.8"
                strokeLinecap="round"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
              />
            );
          })}

          <motion.path
            d="M18 28 C28 12 42 8 50 18 C59 28 69 36 78 48"
            fill="none"
            className="stroke-clay/40"
            strokeWidth="0.8"
            strokeDasharray="2 2"
            strokeLinecap="round"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.6 }}
          />

          <motion.g
            variants={prefersReducedMotion ? undefined : nodeStagger}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="show"
          >
            {nodes.map((node) => {
              const detailY = node.detailPlacement === "above" ? node.y - 18 : node.y + 12;
              const detailTextY =
                node.detailPlacement === "above" ? node.y - 13.75 : node.y + 16.25;

              return (
                <motion.g key={node.id} variants={prefersReducedMotion ? undefined : nodePop}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="12"
                    className="fill-moss/18"
                    filter="url(#node-glow)"
                  />
                  <g filter="url(#node-shadow)">
                    <circle cx={node.x} cy={node.y} r="9.6" fill="rgba(255, 255, 255, 0.7)" />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="8.6"
                      className={node.fillClass}
                      stroke="rgba(255, 255, 255, 0.9)"
                      strokeWidth="0.6"
                    />
                    <text
                      x={node.x}
                      y={node.y + 1}
                      className={node.textClass}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="3.3"
                      fontWeight="700"
                    >
                      {node.label}
                    </text>
                    <rect
                      x={node.x - 11}
                      y={detailY}
                      width="22"
                      height="6.4"
                      rx="1.6"
                      fill="rgba(255, 255, 255, 0.96)"
                      stroke="rgba(47, 93, 80, 0.14)"
                    />
                    <text
                      x={node.x}
                      y={detailTextY}
                      className="fill-graphite"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="2.65"
                      fontWeight="700"
                    >
                      {node.detail}
                    </text>
                  </g>
                </motion.g>
              );
            })}
          </motion.g>
        </svg>
      </div>

      <div className="relative mt-4 rounded-lg border border-moss/15 bg-white/90 p-4 shadow-sm backdrop-blur">
        <div className="grid grid-cols-3 gap-2">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-lg font-semibold text-pine">{stat.value}</p>
              <p className="text-[0.68rem] font-semibold uppercase text-graphite">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
