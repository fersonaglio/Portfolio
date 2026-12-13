import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const stops = [0, 0.1, 0.28, 0.38, 0.44, 0.59, 0.69, 0.85, 0.95, 1];
const xStops = [22, 22, 8, 6, 6, 21, 22, 8, 7, 20];
const yStops = [30, 120, 270, 380, 420, 570, 680, 840, 940, 980];

const trail = 'M 22 30 L 22 120 C 22 180 19 190 17 200 L 9 270 C 7 280 6 320 6 380 L 6 420 C 6 480 8 500 10 510 L 20 570 C 22 580 22 610 22 660 L 22 680 C 22 730 19 760 17 770 L 9 840 C 8 850 7 880 7 920 L 7 940 C 7 970 10 980 13 980 L 20 980';

const DataFlowTrail = () => {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const x = useTransform(scrollYProgress, stops, xStops);
  const y = useTransform(scrollYProgress, stops, yStops);

  return (
    <div className="data-flow-trail" aria-hidden="true">
      <svg viewBox="0 0 28 1000" preserveAspectRatio="none">
        <path className="data-flow-track" d={trail} />
        <motion.path className="data-flow-active" d={trail} style={{ pathLength: reduceMotion ? 0 : scrollYProgress }} />
        <circle className="data-flow-node" cx="22" cy="120" r="2.6" />
        <circle className="data-flow-node" cx="6" cy="420" r="2.6" />
        <circle className="data-flow-node" cx="7" cy="940" r="2.6" />
        <g className="data-flow-tag"><rect x="1" y="108" width="16" height="16" rx="8" /><text x="9" y="116" textAnchor="middle" dominantBaseline="central">UI</text></g>
        <g className="data-flow-tag"><rect x="9" y="412" width="19" height="16" rx="8" /><text x="18.5" y="420" textAnchor="middle" dominantBaseline="central">API</text></g>
        <g className="data-flow-tag"><rect x="9" y="932" width="19" height="16" rx="8" /><text x="18.5" y="940" textAnchor="middle" dominantBaseline="central">DB</text></g>
        <motion.circle className="data-flow-orbit" cx={reduceMotion ? 22 : x} cy={reduceMotion ? 30 : y} r="6" />
        <motion.circle className="data-flow-packet" cx={reduceMotion ? 22 : x} cy={reduceMotion ? 30 : y} r="2.5" />
      </svg>
    </div>
  );
};

export default DataFlowTrail;
