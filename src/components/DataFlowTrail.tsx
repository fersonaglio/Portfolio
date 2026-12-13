import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const stops = [0, 0.1, 0.28, 0.38, 0.44, 0.59, 0.69, 0.85, 0.95, 1];
const xStops = [104, 104, 40, 31, 31, 94, 104, 43, 33, 101];
const yStops = [30, 120, 270, 380, 420, 570, 680, 840, 940, 980];

const trail = 'M 104 30 L 104 120 C 104 180 97 190 92 200 L 40 270 C 34 280 31 320 31 380 L 31 420 C 31 480 37 500 43 510 L 94 570 C 100 580 104 610 104 660 L 104 680 C 104 730 98 760 92 770 L 43 840 C 37 850 33 880 33 920 L 33 940 C 33 970 38 980 44 980 L 101 980';

const DataFlowTrail = () => {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const x = useTransform(scrollYProgress, stops, xStops);
  const y = useTransform(scrollYProgress, stops, yStops);

  return (
    <div className="data-flow-trail" aria-hidden="true">
      <svg viewBox="0 0 130 1000" preserveAspectRatio="none">
        <path className="data-flow-track" d={trail} />
        <motion.path className="data-flow-active" d={trail} style={{ pathLength: reduceMotion ? 0 : scrollYProgress }} />
        <circle className="data-flow-node" cx="104" cy="120" r="2.6" />
        <circle className="data-flow-node" cx="31" cy="420" r="2.6" />
        <circle className="data-flow-node" cx="33" cy="940" r="2.6" />
        <g className="data-flow-tag"><rect x="73" y="108" width="25" height="16" rx="8" /><text x="85.5" y="116" textAnchor="middle" dominantBaseline="central">UI</text></g>
        <g className="data-flow-tag"><rect x="39" y="412" width="31" height="16" rx="8" /><text x="54.5" y="420" textAnchor="middle" dominantBaseline="central">API</text></g>
        <g className="data-flow-tag"><rect x="41" y="932" width="27" height="16" rx="8" /><text x="54.5" y="940" textAnchor="middle" dominantBaseline="central">DB</text></g>
        <motion.circle className="data-flow-orbit" cx={reduceMotion ? 104 : x} cy={reduceMotion ? 30 : y} r="6" />
        <motion.circle className="data-flow-packet" cx={reduceMotion ? 104 : x} cy={reduceMotion ? 30 : y} r="2.5" />
      </svg>
    </div>
  );
};

export default DataFlowTrail;
