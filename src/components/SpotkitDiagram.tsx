import React from 'react';

interface SpotkitDiagramProps {
  type: 'bottlenecks' | 'assistants' | 'training' | 'autonomy';
  className?: string;
}

/**
 * Deterministic Spotkit-spec SVGs (0.5px strokes, Phosphor paths, unique mask/filter IDs)
 * harmonized to XPND Mineral palette (--il-* variables in index.css).
 */
export const SpotkitDiagram: React.FC<SpotkitDiagramProps> = ({
  type,
  className = 'w-36 h-36 sm:w-40 sm:h-40',
}) => {
  const uid = `xpnd-sk-${type}`;

  if (type === 'bottlenecks') {
    // Adapted Spotkit L12 Split: Before fragmented tasks -> Unified workflow
    return (
      <svg
        viewBox="0 0 160 160"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden="true"
        className={className}
      >
        <defs>
          <linearGradient id={`fadeG-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.7" stopColor="#fff" />
            <stop offset="0.82" stopColor="#000" />
          </linearGradient>
          <mask id={`fade-${uid}`}>
            <rect width="160" height="160" fill={`url(#fadeG-${uid})`} />
          </mask>
          <linearGradient id={`panelG-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--il-panel-top, #FCFBF9)" />
            <stop offset="1" stopColor="var(--il-panel, #F7F5F2)" />
          </linearGradient>
          <filter id={`lift-${uid}`} x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow
              dx="0"
              dy="2"
              stdDeviation="2.6"
              floodColor="var(--il-shadow-c, #4A3F33)"
              floodOpacity="var(--il-shadow-o, 0.14)"
            />
          </filter>
        </defs>
        <g mask={`url(#fade-${uid})`}>
          <rect
            x="16"
            y="28"
            width="128"
            height="104"
            rx="14"
            fill="var(--il-ghost, #EAE5DF)"
            stroke="var(--il-line, #B9B1A4)"
            strokeWidth="0.5"
          />
          <rect
            x="22"
            y="22"
            width="116"
            height="108"
            rx="10"
            fill={`url(#panelG-${uid})`}
            stroke="var(--il-line, #B9B1A4)"
            strokeWidth="0.5"
          />
          {/* Left card: fragmented tools */}
          <rect
            x="32"
            y="56"
            width="40"
            height="48"
            rx="7"
            fill="var(--il-surface, #FFFFFF)"
            stroke="var(--il-line, #B9B1A4)"
            strokeWidth="0.5"
          />
          <rect x="39" y="66" width="16" height="4" rx="2" fill="var(--il-fill, #DCD6CE)" />
          <rect x="39" y="75" width="24" height="4" rx="2" fill="var(--il-fill, #DCD6CE)" />
          <rect x="39" y="84" width="18" height="4" rx="2" fill="var(--il-fill, #DCD6CE)" />

          {/* Connector arrow in gap */}
          <g transform="translate(75 75) scale(0.039)" fill="var(--il-accent, #3F6A58)">
            <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
          </g>

          {/* Right card: unified clean output */}
          <rect
            x="88"
            y="56"
            width="40"
            height="48"
            rx="7"
            fill="var(--il-surface, #FFFFFF)"
            stroke="var(--il-line, #B9B1A4)"
            strokeWidth="0.5"
          />
          <rect x="95" y="68" width="24" height="5" rx="2.5" fill="var(--il-stroke, #1A1817)" opacity="0.85" />
          <rect x="95" y="78" width="26" height="4.5" rx="2.25" fill="var(--il-fill, #DCD6CE)" />
          <circle cx="117" cy="94" r="4" fill="var(--il-accent, #3F6A58)" />
        </g>

        {/* Top medallion */}
        <g filter={`url(#lift-${uid})`}>
          <circle
            cx="80"
            cy="30"
            r="14"
            fill="var(--il-surface, #FFFFFF)"
            stroke="var(--il-line, #B9B1A4)"
            strokeWidth="0.5"
          />
        </g>
        <g transform="translate(72.5 22.5) scale(0.05859)" fill="var(--il-stroke, #1A1817)">
          <path d="M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" />
        </g>
      </svg>
    );
  }

  if (type === 'assistants') {
    // Adapted Spotkit L4 Workspace: policies + indexed files + blocked leak
    return (
      <svg
        viewBox="0 0 160 160"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden="true"
        className={className}
      >
        <defs>
          <linearGradient id={`fadeG-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.7" stopColor="#fff" />
            <stop offset="0.82" stopColor="#000" />
          </linearGradient>
          <mask id={`fade-${uid}`}>
            <rect width="160" height="160" fill={`url(#fadeG-${uid})`} />
          </mask>
          <linearGradient id={`panelG-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--il-panel-top, #FCFBF9)" />
            <stop offset="1" stopColor="var(--il-panel, #F7F5F2)" />
          </linearGradient>
          <filter id={`liftL-${uid}`} x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow
              dx="0"
              dy="4"
              stdDeviation="5"
              floodColor="var(--il-shadow-c, #4A3F33)"
              floodOpacity="var(--il-shadow-o, 0.14)"
            />
          </filter>
        </defs>
        <g mask={`url(#fade-${uid})`}>
          <path
            d="M22 18a10 10 0 0 1 10 -10h96a10 10 0 0 1 10 10V160H22z"
            fill={`url(#panelG-${uid})`}
            stroke="var(--il-line, #B9B1A4)"
            strokeWidth="0.5"
          />
          <rect x="22" y="62" width="116" height="0.5" fill="var(--il-line, #B9B1A4)" opacity="0.8" />
          <g transform="translate(32 72) scale(0.04688)" fill="var(--il-stroke-soft, #5C5A58)">
            <path d="M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" />
          </g>
          <rect x="52" y="75" width="52" height="4.5" rx="2.25" fill="var(--il-fill, #DCD6CE)" />
          <g transform="translate(119 73) scale(0.039)" fill="var(--il-accent, #3F6A58)">
            <path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z" />
          </g>
          <g transform="translate(32 94) scale(0.04688)" fill="var(--il-stroke-soft, #5C5A58)">
            <path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Z" />
          </g>
          <rect x="52" y="97" width="44" height="4.5" rx="2.25" fill="var(--il-fill, #DCD6CE)" />
          <g transform="translate(119 95) scale(0.039)" fill="var(--il-accent, #3F6A58)">
            <path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z" />
          </g>
        </g>

        <g filter={`url(#liftL-${uid})`}>
          <rect
            x="11"
            y="24"
            width="138"
            height="27"
            rx="8"
            fill="var(--il-surface, #FFFFFF)"
            stroke="var(--il-line, #B9B1A4)"
            strokeWidth="0.5"
          />
        </g>
        <g transform="translate(24 29.5) scale(0.0625)" fill="var(--il-stroke, #1A1817)">
          <path d="M128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" />
        </g>
        <rect x="49" y="30.5" width="32" height="4.8" rx="2.4" fill="var(--il-stroke, #1A1817)" opacity="0.22" />
        <rect x="49" y="39" width="64" height="5.5" rx="2.75" fill="var(--il-fill, #DCD6CE)" />
      </svg>
    );
  }

  if (type === 'training') {
    // Adapted Spotkit L2 Teams: medallion + raised active role row + receding tracks
    return (
      <svg
        viewBox="0 0 160 160"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden="true"
        className={className}
      >
        <defs>
          <linearGradient id={`fadeG-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.7" stopColor="#fff" />
            <stop offset="0.82" stopColor="#000" />
          </linearGradient>
          <mask id={`fade-${uid}`}>
            <rect width="160" height="160" fill={`url(#fadeG-${uid})`} />
          </mask>
          <linearGradient id={`panelG-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--il-panel-top, #FCFBF9)" />
            <stop offset="1" stopColor="var(--il-panel, #F7F5F2)" />
          </linearGradient>
          <filter id={`liftL-${uid}`} x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow
              dx="0"
              dy="4"
              stdDeviation="5"
              floodColor="var(--il-shadow-c, #4A3F33)"
              floodOpacity="var(--il-shadow-o, 0.14)"
            />
          </filter>
        </defs>
        <g mask={`url(#fade-${uid})`}>
          <rect
            x="33"
            y="16"
            width="110"
            height="152"
            rx="10"
            fill="var(--il-ghost, #EAE5DF)"
            stroke="var(--il-line, #B9B1A4)"
            strokeWidth="0.5"
          />
          <path
            d="M25 18a10 10 0 0 1 10 -10h90a10 10 0 0 1 10 10V160H25z"
            fill={`url(#panelG-${uid})`}
            stroke="var(--il-line, #B9B1A4)"
            strokeWidth="0.5"
          />
          <g opacity="0.7">
            <rect
              x="35"
              y="84"
              width="90"
              height="16"
              rx="6.5"
              fill="var(--il-surface, #FFFFFF)"
              stroke="var(--il-line, #B9B1A4)"
              strokeWidth="0.5"
            />
            <rect x="48" y="89.9" width="54" height="4.2" rx="2.1" fill="var(--il-fill, #DCD6CE)" />
          </g>
          <g opacity="0.45">
            <rect
              x="44"
              y="106"
              width="72"
              height="14"
              rx="6.5"
              fill="var(--il-surface, #FFFFFF)"
              stroke="var(--il-line, #B9B1A4)"
              strokeWidth="0.5"
            />
            <rect x="56" y="110.9" width="42" height="4.2" rx="2.1" fill="var(--il-fill, #DCD6CE)" />
          </g>
        </g>

        <circle
          cx="80"
          cy="33"
          r="14"
          fill="var(--il-surface, #FFFFFF)"
          stroke="var(--il-line, #B9B1A4)"
          strokeWidth="0.5"
        />
        <g transform="translate(72.5 25.5) scale(0.05859)" fill="var(--il-stroke, #1A1817)">
          <path d="M244.8,150.4a8,8,0,0,1-11.2-1.6A51.6,51.6,0,0,0,192,128a8,8,0,0,1-7.37-4.89,8,8,0,0,1,0-6.22A8,8,0,0,1,192,112a24,24,0,1,0-23.24-30,8,8,0,1,1-15.5-4A40,40,0,1,1,219,117.51a67.94,67.94,0,0,1,27.43,21.68A8,8,0,0,1,244.8,150.4ZM190.92,212a8,8,0,1,1-13.84,8,57,57,0,0,0-98.16,0,8,8,0,1,1-13.84-8,72.06,72.06,0,0,1,33.74-29.92,48,48,0,1,1,58.36,0A72.06,72.06,0,0,1,190.92,212ZM128,176a32,32,0,1,0-32-32A32,32,0,0,0,128,176Z" />
        </g>

        <g filter={`url(#liftL-${uid})`}>
          <rect
            x="13"
            y="56"
            width="134"
            height="21"
            rx="7"
            fill="var(--il-surface, #FFFFFF)"
            stroke="var(--il-line, #B9B1A4)"
            strokeWidth="0.5"
          />
        </g>
        <circle cx="28" cy="66.5" r="3.5" fill="var(--il-accent, #3F6A58)" />
        <rect x="40" y="64.2" width="66" height="4.6" rx="2.3" fill="var(--il-stroke, #1A1817)" opacity="0.22" />
      </svg>
    );
  }

  // Default: 'autonomy' -> Adapted Spotkit L11 Timeline / Audit Log
  return (
    <svg
      viewBox="0 0 160 160"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={`fadeG-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.7" stopColor="#fff" />
          <stop offset="0.82" stopColor="#000" />
        </linearGradient>
        <mask id={`fade-${uid}`}>
          <rect width="160" height="160" fill={`url(#fadeG-${uid})`} />
        </mask>
        <linearGradient id={`panelG-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--il-panel-top, #FCFBF9)" />
          <stop offset="1" stopColor="var(--il-panel, #F7F5F2)" />
        </linearGradient>
        <filter id={`lift-${uid}`} x="-60%" y="-60%" width="220%" height="220%">
          <feDropShadow
            dx="0"
            dy="2"
            stdDeviation="2.6"
            floodColor="var(--il-shadow-c, #4A3F33)"
            floodOpacity="var(--il-shadow-o, 0.14)"
          />
        </filter>
      </defs>
      <g mask={`url(#fade-${uid})`}>
        <rect
          x="36"
          y="16"
          width="104"
          height="152"
          rx="10"
          fill="var(--il-ghost, #EAE5DF)"
          stroke="var(--il-line, #B9B1A4)"
          strokeWidth="0.5"
        />
        <path
          d="M28 18a10 10 0 0 1 10 -10h84a10 10 0 0 1 10 10V160H28z"
          fill={`url(#panelG-${uid})`}
          stroke="var(--il-line, #B9B1A4)"
          strokeWidth="0.5"
        />
        <rect x="44" y="56" width="0.5" height="70" fill="var(--il-line, #B9B1A4)" opacity="0.7" />
        <circle cx="44" cy="56" r="3.6" fill="var(--il-accent, #3F6A58)" />
        <circle cx="44" cy="80" r="3.6" fill="var(--il-fill, #DCD6CE)" />
        <circle cx="44" cy="104" r="3.6" fill="var(--il-fill, #DCD6CE)" />
        <rect x="58" y="49" width="22" height="4.2" rx="2.1" fill="var(--il-fill, #DCD6CE)" />
        <rect x="58" y="56.4" width="50" height="5.2" rx="2.6" fill="var(--il-fill, #DCD6CE)" />
        <rect x="58" y="73" width="22" height="4.2" rx="2.1" fill="var(--il-fill, #DCD6CE)" />
        <rect x="58" y="80.4" width="50" height="5.2" rx="2.6" fill="var(--il-fill, #DCD6CE)" />
        <rect x="58" y="97" width="22" height="4.2" rx="2.1" fill="var(--il-fill, #DCD6CE)" />
        <rect x="58" y="104.4" width="50" height="5.2" rx="2.6" fill="var(--il-fill, #DCD6CE)" />
      </g>
      <g filter={`url(#lift-${uid})`}>
        <rect
          x="18"
          y="14"
          width="74"
          height="22"
          rx="8"
          fill="var(--il-surface, #FFFFFF)"
          stroke="var(--il-line, #B9B1A4)"
          strokeWidth="0.5"
        />
      </g>
      <g transform="translate(27 19) scale(0.04688)" fill="var(--il-stroke, #1A1817)">
        <path d="M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z" />
      </g>
      <rect x="44" y="22.4" width="34" height="4.6" rx="2.3" fill="var(--il-stroke, #1A1817)" opacity="0.22" />
    </svg>
  );
};
