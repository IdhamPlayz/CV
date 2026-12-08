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

export const TechIcon: React.FC<TechIconProps> = ({ name, className = 'h-4 w-4' }) => {
  const key = name.toLowerCase();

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
