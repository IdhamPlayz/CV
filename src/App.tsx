import React from 'react';
import {
  Activity,
  Award,
  BarChart2,
  Clock,
  Code2,
  Compass,
  Cpu,
  Database,
  FileSpreadsheet,
  FileText,
  GitBranch,
  LineChart,
  Mic,
  Network,
  ServerCog,
  Terminal,
  Wrench,
} from 'lucide-react';

interface TechIconProps {
  name: string;
  className?: string;
}

export const GitHubLogo: React.FC<{ className?: string }> = ({
  className = 'h-4 w-4',
}) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export const LinkedInLogo: React.FC<{ className?: string }> = ({
  className = 'h-4 w-4',
}) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
    <circle cx="7.5" cy="7.5" r="1.4" fill="#FFFFFF" />
    <rect x="6.25" y="10.2" width="2.5" height="7.8" rx="0.6" fill="#FFFFFF" />
    <path
      d="M11 10.2h2.35v1.15h.03c.33-.62 1.15-1.28 2.37-1.28 2.53 0 3 1.66 3 3.82V18h-2.5v-3.6c0-.86-.02-1.97-1.2-1.97-1.2 0-1.38.94-1.38 1.9V18H11v-7.8z"
      fill="#FFFFFF"
    />
  </svg>
);

export const TechIcon: React.FC<TechIconProps> = ({ name, className = 'h-4 w-4' }) => {
  const key = name.toLowerCase();

  if (key.includes('github')) {
    return <GitHubLogo className={className} />;
  }
  if (key.includes('linkedin')) {
    return <LinkedInLogo className={className} />;
  }

  // Python geometric dual-snake mark
  if (key.includes('python')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h4v.6H6.5C4.2 6.3 2.5 8 2.5 11.4c0 3.4 1.5 5 3.6 5h1.8v-2.4c0-2 1.6-3.7 3.7-3.7h4.8c1.6 0 2.9-1.3 2.9-2.9V4.9C19.3 3.1 17.6 2 11.9 2zm-1.6 1.8a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z"
          fill="#3B82F6"
        />
        <path
          d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9h-4v-.6h5.6c2.3 0 4-1.7 4-5.1 0-3.4-1.5-5-3.6-5h-1.8v2.4c0 2-1.6 3.7-3.7 3.7H7.6c-1.6 0-2.9 1.3-2.9 2.9v2.5C4.7 20.9 6.4 22 12.1 22zm1.6-1.8a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"
          fill="#F59E0B"
        />
      </svg>
    );
  }

  // Power BI rising columns mark
  if (key.includes('power bi') || key.includes('power query')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="4" y="13" width="4" height="8" rx="1" fill="#F59E0B" />
        <rect x="10" y="8" width="4" height="13" rx="1" fill="#FBBF24" />
        <rect x="16" y="3" width="4" height="18" rx="1" fill="#FDE047" />
      </svg>
    );
  }

  // Tableau starburst geometric cross mark
  if (key.includes('tableau')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M12 2v5M9.5 4.5h5M12 17v5M9.5 19.5h5M2 12h5M4.5 9.5v5M17 12h5M19.5 9.5v5"
          stroke="#06B6D4"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M12 9v6M9 12h6"
          stroke="#F97316"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // HTML5 & CSS3 shield/brackets mark
  if (key.includes('html') || key.includes('css')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M8 7L3 12l5 5M16 7l5 5-5 5M13.5 5l-3 14"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // C++ geometric hexagon mark
  if (key.includes('c++') || key === 'cpp') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M12 2L20.66 7v10L12 22l-8.66-5V7L12 2z"
          fill="#2563EB"
          fillOpacity="0.2"
          stroke="#3B82F6"
          strokeWidth="1.8"
        />
        <text
          x="12"
          y="14.5"
          textAnchor="middle"
          fill="#60A5FA"
          fontSize="7.5"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
        >
          C++
        </text>
      </svg>
    );
  }

  // JavaScript mark (must come before 'java' check)
  if (key.includes('javascript') || key === 'js') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#FACC15" />
        <text
          x="12.5"
          y="16.5"
          textAnchor="middle"
          fill="#0F172A"
          fontSize="9.5"
          fontWeight="800"
          fontFamily="JetBrains Mono, monospace"
        >
          JS
        </text>
      </svg>
    );
  }

  // TypeScript mark
  if (key.includes('typescript') || key === 'ts') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#3B82F6" />
        <text
          x="12.5"
          y="16.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9.5"
          fontWeight="800"
          fontFamily="JetBrains Mono, monospace"
        >
          TS
        </text>
      </svg>
    );
  }

  // PHP mark
  if (key.includes('php')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="6.5"
          fill="#6366F1"
          fillOpacity="0.22"
          stroke="#818CF8"
          strokeWidth="1.7"
        />
        <text
          x="12"
          y="14.5"
          textAnchor="middle"
          fill="#A5B4FC"
          fontSize="7"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
        >
          PHP
        </text>
      </svg>
    );
  }

  // Java mark
  if (key.includes('java')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M5 12h10v4a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-4z"
          fill="none"
          stroke="#FB923C"
          strokeWidth="1.9"
        />
        <path
          d="M15 13h2a2 2 0 0 1 0 4h-2"
          fill="none"
          stroke="#FB923C"
          strokeWidth="1.9"
        />
        <path
          d="M8.5 8.5c0-1.5 1.5-2 1.5-3.5M12 8.5c0-1.5 1.5-2 1.5-3.5"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // VS Code ribbon mark
  if (key.includes('visual studio') || key.includes('vs code')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M17 3l4 2v14l-4 2-9-7.5L4.5 16 3 14.5 6.5 12 3 9.5 4.5 8 8 10.5 17 3z"
          fill="#3B82F6"
        />
      </svg>
    );
  }

  if (key.includes('sql') || key.includes('relational')) {
    return <Database className={`${className} text-[#38BDF8]`} />;
  }
  if (key.includes('scikit') || key.includes('predictive') || key.includes('joblib')) {
    return <Cpu className={`${className} text-[#10B981]`} />;
  }
  if (key.includes('visualization')) {
    return <BarChart2 className={`${className} text-[#3B82F6]`} />;
  }
  if (key.includes('excel')) {
    return <FileSpreadsheet className={`${className} text-[#10B981]`} />;
  }
  if (key.includes('word') || key.includes('documentation')) {
    return <FileText className={`${className} text-[#60A5FA]`} />;
  }
  if (key.includes('metatrader') || key.includes('rsi') || key.includes('quantitative')) {
    return <LineChart className={`${className} text-[#06B6D4]`} />;
  }
  if (key.includes('troubleshooting')) {
    return <Wrench className={`${className} text-[#38BDF8]`} />;
  }
  if (key.includes('maintenance')) {
    return <ServerCog className={`${className} text-[#10B981]`} />;
  }
  if (key.includes('network') || key.includes('cisco') || key.includes('lan/wan')) {
    return <Network className={`${className} text-[#3B82F6]`} />;
  }
  if (key.includes('decision')) {
    return <Compass className={`${className} text-[#06B6D4]`} />;
  }
  if (key.includes('leadership')) {
    return <Award className={`${className} text-[#10B981]`} />;
  }
  if (key.includes('speaking')) {
    return <Mic className={`${className} text-[#38BDF8]`} />;
  }
  if (key.includes('time')) {
    return <Clock className={`${className} text-[#60A5FA]`} />;
  }
  if (key.includes('git') || key.includes('pipeline')) {
    return <GitBranch className={`${className} text-[#06B6D4]`} />;
  }
  if (key.includes('terminal')) {
    return <Terminal className={`${className} text-[#10B981]`} />;
  }
  if (key.includes('analytics')) {
    return <Activity className={`${className} text-[#06B6D4]`} />;
  }

  return <Code2 className={`${className} text-[#38BDF8]`} />;
};
