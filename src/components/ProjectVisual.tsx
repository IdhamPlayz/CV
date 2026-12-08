import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Language } from '../data/portfolioData';

interface ProjectVisualProps {
  projectId: string;
  lang: Language;
  interactive?: boolean;
}

const RSI_POINTS = [
  { x: 20, priceY: 62, rsi: 44, label: 'S1' },
  { x: 56, priceY: 54, rsi: 53, label: 'S2' },
  { x: 92, priceY: 43, rsi: 66, label: 'S3' },
  { x: 128, priceY: 32, rsi: 74, label: 'S4' },
  { x: 164, priceY: 38, rsi: 62, label: 'S5' },
  { x: 200, priceY: 50, rsi: 48, label: 'S6' },
  { x: 236, priceY: 66, rsi: 28, label: 'S7' },
  { x: 272, priceY: 58, rsi: 41, label: 'S8' },
  { x: 308, priceY: 42, rsi: 59, label: 'S9' },
  { x: 344, priceY: 30, rsi: 72, label: 'S10' },
];

export const ProjectVisual: React.FC<ProjectVisualProps> = ({
  projectId,
  lang,
  interactive = false,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [activeStage, setActiveStage] = useState<number>(0);

  if (projectId === 'bi-dashboards') {
    const stages = ['SQL Query & Join', 'Power Query Clean', 'Tableau / Power BI'];

    return (
      <div className="w-full rounded-xl bg-[#0F172A] dark:bg-[#090F1E] border border-slate-800 p-5 text-slate-100 select-none">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <span className="font-mono text-xs text-slate-400">
            {lang === 'id' ? 'Alur Model Relasional & KPI' : 'Relational Model & KPI Flow'}
          </span>
          {interactive ? (
            <div className="flex items-center gap-1 bg-slate-900 p-0.5 rounded-md border border-slate-800">
              {stages.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`px-2 py-1 text-[11px] font-mono rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeStage === idx
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {idx + 1}. {label.split(' ')[0]}
                </button>
              ))}
            </div>
          ) : (
            <span className="font-mono text-[11px] text-[#5EEAD4]">SQL · Power Query</span>
          )}
        </div>

        <svg
          viewBox="0 0 360 152"
          className="w-full h-36"
          role="img"
          aria-label="Business Intelligence relational schema and trend visualization"
        >
          {/* Relational table nodes */}
          <rect
            x="10"
            y="18"
            width="86"
            height="48"
            rx="6"
            fill={activeStage === 0 ? '#1E3A8A' : '#1E293B'}
            stroke={activeStage === 0 ? '#60A5FA' : '#334155'}
            strokeWidth="1.2"
          />
          <text x="20" y="36" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">
            fact_records
          </text>
          <text x="20" y="52" fill="#E2E8F0" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            SELECT · JOIN
          </text>

          <rect
            x="10"
            y="84"
            width="86"
            height="48"
            rx="6"
            fill={activeStage === 0 ? '#1E3A8A' : '#1E293B'}
            stroke={activeStage === 0 ? '#60A5FA' : '#334155'}
            strokeWidth="1.2"
          />
          <text x="20" y="102" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">
            dim_entities
          </text>
          <text x="20" y="118" fill="#E2E8F0" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            PK / FK Key
          </text>

          {/* Animated data-flow connector lines */}
          <path
            d="M96 42 H128 V76 H146"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="1.5"
            className="animate-svg-flow"
          />
          <path
            d="M96 108 H128 V76"
            fill="none"
            stroke="#5EEAD4"
            strokeWidth="1.5"
            className="animate-svg-flow"
          />

          {/* Power Query Transform node */}
          <rect
            x="146"
            y="46"
            width="82"
            height="60"
            rx="6"
            fill={activeStage === 1 ? '#1E3A8A' : '#1E293B'}
            stroke={activeStage === 1 ? '#60A5FA' : '#334155'}
            strokeWidth="1.2"
          />
          <text x="156" y="68" fill="#5EEAD4" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Power Query
          </text>
          <text x="156" y="84" fill="#E2E8F0" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Clean &amp; Model
          </text>
          <text x="156" y="96" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono, monospace">
            Schema Ready
          </text>

          <path
            d="M228 76 H252"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="1.5"
            className="animate-svg-flow"
          />

          {/* Output KPI Dashboard visual with staggered animated bars & trend path */}
          <rect
            x="252"
            y="18"
            width="98"
            height="114"
            rx="6"
            fill={activeStage === 2 ? '#172554' : '#1E293B'}
            stroke={activeStage === 2 ? '#60A5FA' : '#334155'}
            strokeWidth="1.2"
          />
          <text x="263" y="35" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            BI Trends
          </text>
          {[32, 48, 38, 62, 54, 72].map((h, i) => (
            <motion.rect
              key={i}
              x={265 + i * 12}
              y={114 - h * 0.75}
              width="7"
              height={h * 0.75}
              rx="2"
              fill={i >= 4 ? '#3B82F6' : '#0D9488'}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'bottom', transformBox: 'fill-box' }}
            />
          ))}
          <motion.path
            d="M268 88 L280 76 L292 84 L304 64 L316 70 L328 54"
            fill="none"
            stroke="#93C5FD"
            strokeWidth="1.8"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.2, ease: 'easeOut' }}
          />
        </svg>
      </div>
    );
  }

  if (projectId === 'graduation-classifier') {
    const pipelineNodes = [
      { code: 'pandas / numpy', title: lang === 'id' ? 'Rekam Akademik' : 'Academic Records' },
      { code: 'scikit-learn', title: lang === 'id' ? 'Klasifikasi' : 'Classification' },
      { code: 'joblib', title: lang === 'id' ? 'Model Tersimpan' : 'Saved Model' },
    ];

    return (
      <div className="w-full rounded-xl bg-[#0F172A] dark:bg-[#090F1E] border border-slate-800 p-5 text-slate-100 select-none">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <span className="font-mono text-xs text-slate-400">
            {lang === 'id' ? 'Pipeline Prediksi Kelulusan' : 'Graduation Classifier Pipeline'}
          </span>
          <span className="font-mono text-[11px] text-[#93C5FD]">Python ML</span>
        </div>

        <svg
          viewBox="0 0 360 152"
          className="w-full h-36"
          role="img"
          aria-label="Student Graduation Path Predictive Classifier pipeline diagram"
        >
          {pipelineNodes.map((node, idx) => {
            const x = 10 + idx * 118;
            const isSelected = interactive && activeStage === idx;
            return (
              <motion.g
                key={node.code}
                className={interactive ? 'cursor-pointer' : ''}
                onClick={() => interactive && setActiveStage(idx)}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
              >
                <rect
                  x={x}
                  y="20"
                  width="104"
                  height="64"
                  rx="6"
                  fill={isSelected ? '#1E3A8A' : '#1E293B'}
                  stroke={isSelected || idx === 1 ? '#3B82F6' : '#334155'}
                  strokeWidth="1.2"
                />
                <text
                  x={x + 10}
                  y="40"
                  fill="#5EEAD4"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.code}
                </text>
                <text
                  x={x + 10}
                  y="60"
                  fill="#F8FAFC"
                  fontSize="9.5"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight="600"
                >
                  {node.title}
                </text>
                {idx < 2 && (
                  <path
                    d={`M${x + 104} 52 H${x + 118}`}
                    stroke="#60A5FA"
                    strokeWidth="1.6"
                    className="animate-svg-flow"
                  />
                )}
              </motion.g>
            );
          })}

          <rect x="10" y="100" width="340" height="34" rx="6" fill="#1E293B" stroke="#334155" />
          <text x="22" y="121" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">
            {lang === 'id'
              ? 'Output: Klasifikasi Linimasa → Penasihatan Akademik'
              : 'Output: Timeline Classification → Academic Advising'}
          </text>
        </svg>
      </div>
    );
  }

  // Default: mt5-technical-analysis (8-period RSI)
  const rsiPath = RSI_POINTS.map((p, idx) => {
    const y = 138 - (p.rsi / 100) * 64;
    return `${idx === 0 ? 'M' : 'L'}${p.x} ${y.toFixed(1)}`;
  }).join(' ');

  const pricePath = RSI_POINTS.map((p, idx) => {
    return `${idx === 0 ? 'M' : 'L'}${p.x} ${p.priceY}`;
  }).join(' ');

  const activePoint = hoveredIdx !== null ? RSI_POINTS[hoveredIdx] : RSI_POINTS[3];

  return (
    <div className="w-full rounded-xl bg-[#0F172A] dark:bg-[#090F1E] border border-slate-800 p-5 text-slate-100 select-none">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <span className="font-mono text-xs text-slate-400">MetaTrader 5 · RSI (8)</span>
        <span className="font-mono text-[11px] text-[#5EEAD4] tabular-nums">
          {activePoint.label} · RSI: {activePoint.rsi}
        </span>
      </div>

      <svg
        viewBox="0 0 360 152"
        className="w-full h-36"
        role="img"
        aria-label="8-period RSI quantitative chart in MetaTrader 5"
      >
        {/* Animated Price trajectory upper panel */}
        <motion.path
          d={pricePath}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="1.8"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
        {/* Divider */}
        <line x1="12" y1="74" x2="348" y2="74" stroke="#334155" strokeDasharray="3 3" />
        {/* RSI 70 and 30 bounds */}
        <line x1="12" y1="93" x2="348" y2="93" stroke="#475569" strokeDasharray="2 3" />
        <line x1="12" y1="119" x2="348" y2="119" stroke="#475569" strokeDasharray="2 3" />
        <text x="12" y="90" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono, monospace">
          70
        </text>
        <text x="12" y="129" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono, monospace">
          30
        </text>

        {/* Animated 8-period RSI curve */}
        <motion.path
          d={rsiPath}
          fill="none"
          stroke="#3B82F6"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
        />

        {/* Interactive hover points */}
        {RSI_POINTS.map((p, idx) => {
          const rsiY = 138 - (p.rsi / 100) * 64;
          const isActive = hoveredIdx === idx;
          return (
            <g
              key={p.label}
              onMouseEnter={() => interactive && setHoveredIdx(idx)}
              onMouseLeave={() => interactive && setHoveredIdx(null)}
              className={interactive ? 'cursor-crosshair' : ''}
            >
              <motion.circle
                cx={p.x}
                cy={rsiY}
                r={isActive ? 5 : 2.5}
                fill={p.rsi >= 70 || p.rsi <= 30 ? '#5EEAD4' : '#93C5FD'}
                animate={{ scale: isActive ? 1.25 : 1 }}
                transition={{ duration: 0.15 }}
              />
              <rect x={p.x - 14} y="16" width="28" height="128" fill="transparent" />
            </g>
          );
        })}
      </svg>
    </div>
  );
};
