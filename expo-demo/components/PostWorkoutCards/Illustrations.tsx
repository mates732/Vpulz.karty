/**
 * VPULZ Illustration System
 * Luxury Athlete × Data-Driven Lab
 * 
 * Minimal, engineered, measured visuals
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, Circle, Line, Rect, Ellipse } from 'react-native-svg';

const ACCENT_EMERALD = '#7CFF6B';
const ACCENT_CYAN = '#00D1FF';
const ACCENT_GOLD = '#FFD700';

// ========================================
// COMPARISON ILLUSTRATIONS
// Clean vector silhouettes for weight comparisons
// ========================================

export const ElephantSilhouette: React.FC<{ size?: number; color?: string; opacity?: number }> = ({ 
  size = 100, 
  color = ACCENT_EMERALD, 
  opacity = 0.2 
}) => (
  <Svg width={size} height={size * 0.7} viewBox="0 0 100 70" style={{ opacity }}>
    <Path 
      d="M85,35 L82,30 L78,28 L75,30 L72,35 Q70,40 68,42 L60,45 L55,47 Q50,48 45,48 Q40,48 35,47 L27,45 L19,42 Q17,40 15,35 L12,30 L9,28 L6,30 L3,35 L5,42 L10,45 Q12,47 15,48 L20,50 Q25,52 30,53 Q40,55 50,55 Q60,55 70,53 Q75,52 80,50 L85,48 Q88,47 90,45 L95,42 L97,35 Z M20,32 Q22,30 25,30 Q28,30 30,32 Q32,34 32,37 Q32,40 30,42 Q28,44 25,44 Q22,44 20,42 Q18,40 18,37 Q18,34 20,32 Z"
      stroke={color}
      strokeWidth="2"
      fill="none"
    />
  </Svg>
);

export const RhinocerosSilhouette: React.FC<{ size?: number; color?: string; opacity?: number }> = ({ 
  size = 100, 
  color = ACCENT_EMERALD, 
  opacity = 0.2 
}) => (
  <Svg width={size} height={size * 0.6} viewBox="0 0 100 60" style={{ opacity }}>
    <Path 
      d="M10,40 L15,35 Q20,30 25,28 L30,26 Q35,25 40,25 L45,25 Q50,25 55,26 L60,28 Q65,30 70,35 L75,40 L72,45 L65,48 L60,50 L55,51 Q50,52 45,52 Q40,52 35,51 L30,50 L25,48 L18,45 Z M65,30 L68,25 L70,28 M58,18 L60,22 L58,25"
      stroke={color}
      strokeWidth="2"
      fill="none"
    />
  </Svg>
);

export const CarSilhouette: React.FC<{ size?: number; color?: string; opacity?: number }> = ({ 
  size = 100, 
  color = ACCENT_EMERALD, 
  opacity = 0.2 
}) => (
  <Svg width={size} height={size * 0.5} viewBox="0 0 100 50" style={{ opacity }}>
    <Path 
      d="M10,35 L15,30 L25,25 L35,22 L50,20 L65,22 L75,25 L85,30 L90,35 L90,40 L85,42 L80,43 L75,42 L72,40 L28,40 L25,42 L20,43 L15,42 L10,40 Z M30,25 L35,20 L50,18 L65,20 L70,25 Z"
      stroke={color}
      strokeWidth="2"
      fill="none"
    />
    <Circle cx="25" cy="40" r="5" stroke={color} strokeWidth="2" fill="none" />
    <Circle cx="75" cy="40" r="5" stroke={color} strokeWidth="2" fill="none" />
  </Svg>
);

export const MotorcycleSilhouette: React.FC<{ size?: number; color?: string; opacity?: number }> = ({ 
  size = 100, 
  color = ACCENT_EMERALD, 
  opacity = 0.2 
}) => (
  <Svg width={size} height={size * 0.6} viewBox="0 0 100 60" style={{ opacity }}>
    <Circle cx="25" cy="45" r="12" stroke={color} strokeWidth="2" fill="none" />
    <Circle cx="75" cy="45" r="12" stroke={color} strokeWidth="2" fill="none" />
    <Path 
      d="M25,45 L40,30 L50,25 L60,30 L70,35 L75,45"
      stroke={color}
      strokeWidth="2"
      fill="none"
    />
    <Path d="M50,25 L55,20 L60,22" stroke={color} strokeWidth="2" fill="none" />
  </Svg>
);

export const GorillaSilhouette: React.FC<{ size?: number; color?: string; opacity?: number }> = ({ 
  size = 100, 
  color = ACCENT_EMERALD, 
  opacity = 0.2 
}) => (
  <Svg width={size} height={size * 0.8} viewBox="0 0 100 80" style={{ opacity }}>
    <Path 
      d="M50,20 Q55,18 60,20 L65,25 L68,30 L70,40 L68,50 L65,55 Q60,58 55,58 L50,58 Q45,58 40,55 L35,50 L32,40 L30,30 L32,25 L35,20 Q40,18 45,20 L50,20 Z M30,35 L20,40 L15,50 L20,55 M70,35 L80,40 L85,50 L80,55"
      stroke={color}
      strokeWidth="2"
      fill="none"
    />
  </Svg>
);

export const PianoSilhouette: React.FC<{ size?: number; color?: string; opacity?: number }> = ({ 
  size = 100, 
  color = ACCENT_EMERALD, 
  opacity = 0.2 
}) => (
  <Svg width={size} height={size * 0.6} viewBox="0 0 100 60" style={{ opacity }}>
    <Rect x="15" y="25" width="70" height="30" stroke={color} strokeWidth="2" fill="none" />
    <Line x1="25" y1="25" x2="25" y2="40" stroke={color} strokeWidth="1.5" opacity={0.5} />
    <Line x1="35" y1="25" x2="35" y2="40" stroke={color} strokeWidth="1.5" opacity={0.5} />
    <Line x1="45" y1="25" x2="45" y2="40" stroke={color} strokeWidth="1.5" opacity={0.5} />
    <Line x1="55" y1="25" x2="55" y2="40" stroke={color} strokeWidth="1.5" opacity={0.5} />
    <Line x1="65" y1="25" x2="65" y2="40" stroke={color} strokeWidth="1.5" opacity={0.5} />
    <Line x1="75" y1="25" x2="75" y2="40" stroke={color} strokeWidth="1.5" opacity={0.5} />
  </Svg>
);

export const BarbellStackSilhouette: React.FC<{ size?: number; color?: string; opacity?: number }> = ({ 
  size = 100, 
  color = ACCENT_EMERALD, 
  opacity = 0.2 
}) => (
  <Svg width={size} height={size * 0.8} viewBox="0 0 100 80" style={{ opacity }}>
    <Line x1="20" y1="30" x2="80" y2="30" stroke={color} strokeWidth="3" />
    <Rect x="15" y="25" width="10" height="10" stroke={color} strokeWidth="2" fill="none" />
    <Rect x="75" y="25" width="10" height="10" stroke={color} strokeWidth="2" fill="none" />
    <Line x1="20" y1="50" x2="80" y2="50" stroke={color} strokeWidth="3" opacity={0.6} />
    <Rect x="15" y="45" width="10" height="10" stroke={color} strokeWidth="2" fill="none" opacity={0.6} />
    <Rect x="75" y="45" width="10" height="10" stroke={color} strokeWidth="2" fill="none" opacity={0.6} />
  </Svg>
);

// ========================================
// PERFORMANCE ILLUSTRATIONS
// Data-driven, minimal lab aesthetics
// ========================================

export const CircularProgressRing: React.FC<{ 
  progress: number; 
  size?: number; 
  color?: string; 
  opacity?: number 
}> = ({ 
  progress = 75, 
  size = 120, 
  color = ACCENT_EMERALD, 
  opacity = 0.2 
}) => {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;
  
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120" style={{ opacity }}>
      {/* Background ring */}
      <Circle 
        cx="60" 
        cy="60" 
        r={radius} 
        stroke="rgba(255,255,255,0.05)" 
        strokeWidth="2" 
        fill="none" 
      />
      {/* Progress ring */}
      <Circle 
        cx="60" 
        cy="60" 
        r={radius} 
        stroke={color} 
        strokeWidth="2" 
        fill="none"
        strokeDasharray={circumference}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        transform="rotate(-90 60 60)"
      />
    </Svg>
  );
};

export const LabGridTexture: React.FC<{ size?: number; opacity?: number }> = ({ 
  size = 200, 
  opacity = 0.05 
}) => (
  <Svg 
    width={size} 
    height={size} 
    viewBox="0 0 200 200" 
    style={{ position: 'absolute', top: 0, left: 0, opacity }}
  >
    {[...Array(10)].map((_, i) => (
      <React.Fragment key={i}>
        <Line x1={i * 20} y1="0" x2={i * 20} y2="200" stroke="#00D1FF" strokeWidth="0.5" />
        <Line x1="0" y1={i * 20} x2="200" y2={i * 20} stroke="#00D1FF" strokeWidth="0.5" />
      </React.Fragment>
    ))}
  </Svg>
);

export const WireframeHuman: React.FC<{ 
  highlightZone?: string; 
  size?: number; 
  color?: string; 
  opacity?: number 
}> = ({ 
  highlightZone = 'chest', 
  size = 80, 
  color = ACCENT_EMERALD, 
  opacity = 0.2 
}) => (
  <Svg width={size} height={size * 1.5} viewBox="0 0 80 120" style={{ opacity }}>
    {/* Head */}
    <Circle cx="40" cy="15" r="8" stroke="#8BA2C2" strokeWidth="1.5" fill="none" />
    {/* Body */}
    <Line x1="40" y1="23" x2="40" y2="60" stroke="#8BA2C2" strokeWidth="1.5" />
    {/* Arms */}
    <Line x1="40" y1="30" x2="25" y2="50" stroke="#8BA2C2" strokeWidth="1.5" />
    <Line x1="40" y1="30" x2="55" y2="50" stroke="#8BA2C2" strokeWidth="1.5" />
    {/* Legs */}
    <Line x1="40" y1="60" x2="30" y2="90" stroke="#8BA2C2" strokeWidth="1.5" />
    <Line x1="40" y1="60" x2="50" y2="90" stroke="#8BA2C2" strokeWidth="1.5" />
    {/* Highlight zone */}
    <Ellipse 
      cx="40" 
      cy="40" 
      rx="12" 
      ry="16" 
      stroke={color} 
      strokeWidth="2" 
      fill={`${color}15`} 
    />
  </Svg>
);

export const FinancialBars: React.FC<{ 
  values?: number[]; 
  size?: number; 
  color?: string; 
  opacity?: number 
}> = ({ 
  values = [60, 80, 70, 90, 75], 
  size = 120, 
  color = ACCENT_EMERALD, 
  opacity = 0.1 
}) => {
  const maxHeight = 100;
  const barWidth = size / values.length - 4;
  
  return (
    <Svg 
      width={size} 
      height={maxHeight} 
      viewBox={`0 0 ${size} ${maxHeight}`} 
      style={{ opacity }}
    >
      {values.map((value, i) => {
        const height = (value / 100) * maxHeight;
        return (
          <Rect 
            key={i}
            x={i * (size / values.length) + 2}
            y={maxHeight - height}
            width={barWidth}
            height={height}
            fill={color}
          />
        );
      })}
    </Svg>
  );
};

export const TelemetryLine: React.FC<{ 
  points?: number[]; 
  size?: number; 
  color?: string; 
  opacity?: number 
}> = ({ 
  points = [30, 45, 40, 60, 55, 75, 70], 
  size = 200, 
  color = ACCENT_EMERALD, 
  opacity = 0.8 
}) => {
  const height = 60;
  const segmentWidth = size / (points.length - 1);
  
  const pathData = points
    .map((value, i) => {
      const x = i * segmentWidth;
      const y = height - (value / 100) * height;
      return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
    })
    .join(' ');
  
  return (
    <Svg width={size} height={height} viewBox={`0 0 ${size} ${height}`} style={{ opacity }}>
      {/* Subtle grid */}
      <Line x1="0" y1={height / 2} x2={size} y2={height / 2} stroke="#8BA2C2" strokeWidth="0.5" opacity={0.2} />
      {/* Telemetry line */}
      <Path d={pathData} stroke={color} strokeWidth="2" fill="none" />
      {/* Peak highlight */}
      <Circle cx={size * 0.75} cy={height * 0.25} r="3" fill={color} opacity={1} />
    </Svg>
  );
};

export default {
  ElephantSilhouette,
  RhinocerosSilhouette,
  CarSilhouette,
  MotorcycleSilhouette,
  GorillaSilhouette,
  PianoSilhouette,
  BarbellStackSilhouette,
  CircularProgressRing,
  LabGridTexture,
  WireframeHuman,
  FinancialBars,
  TelemetryLine,
};
