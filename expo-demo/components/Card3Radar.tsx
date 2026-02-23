import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import Svg, { Circle, Line, Polygon, Text as SvgText, Defs, LinearGradient, Stop } from 'react-native-svg';
import { MaterialIcons } from '@expo/vector-icons';

type Metrics = Record<string, number>;

function pointsForValues(values: number[], radius = 60, cx = 80, cy = 80) {
  const angleStep = (Math.PI * 2) / values.length;
  return values.map((v, i) => {
    const angle = -Math.PI / 2 + i * angleStep;
    const r = (v / 100) * radius;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    return `${x},${y}`;
  }).join(' ');
}

export default function Card3Radar({ metrics }: { metrics: Metrics }) {
  const keys = Object.keys(metrics);
  const values = keys.map(k => metrics[k]);
  const polygonPoints = pointsForValues(values);
  return (
    <View style={styles.card}>
      <BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFillObject} />
      <View style={styles.headerRow}>
        <Text style={styles.title}>Radar</Text>
        <MaterialIcons name="donut-large" size={18} color="#6AF3FF" />
      </View>
      <Svg width={220} height={200} viewBox="0 0 220 200">
        <Defs>
          <LinearGradient id="radar" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#6AF3FF" stopOpacity="0.8" />
            <Stop offset="100%" stopColor="#2563EB" stopOpacity="0.6" />
          </LinearGradient>
        </Defs>
        {[1, 0.66, 0.33].map((r, idx) => (
          <Circle key={idx} cx={110} cy={100} r={70 * r} stroke="rgba(255,255,255,0.07)" strokeWidth={1} fill="none" />
        ))}
        {keys.map((k, i) => {
          const angle = -Math.PI / 2 + i * (Math.PI * 2 / keys.length);
          const x = 110 + 78 * Math.cos(angle);
          const y = 100 + 78 * Math.sin(angle);
          return <Line key={k} x1={110} y1={100} x2={x} y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth={1} />;
        })}
        <Polygon points={polygonPoints.replace(/([0-9.]+)/g, m => `${parseFloat(m) + 30}`)} fill="url(#radar)" opacity={0.45} />
        {keys.map((k, i) => {
          const angle = -Math.PI / 2 + i * (Math.PI * 2 / keys.length);
          const x = 110 + 78 * Math.cos(angle);
          const y = 100 + 78 * Math.sin(angle);
          const glowX = 110 + (values[i] / 100) * 70 * Math.cos(angle);
          const glowY = 100 + (values[i] / 100) * 70 * Math.sin(angle);
          return (
            <React.Fragment key={k}>
              <Circle cx={glowX} cy={glowY} r={4} fill="#6AF3FF" opacity={0.9} />
              <Circle cx={glowX} cy={glowY} r={10} fill="rgba(106,243,255,0.18)" />
              <SvgText x={x + 8} y={y} fontSize="10" fill="#cbd5e1" textAnchor="start">{k[0].toUpperCase()}</SvgText>
            </React.Fragment>
          );
        })}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: 280, backgroundColor: 'rgba(255,255,255,0.05)', padding: 16, borderRadius: 24, borderWidth: 1, borderColor: 'rgba(106,243,255,0.2)', overflow: 'hidden' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  title: { color: '#E9EEFF', fontWeight: '800', fontSize: 16 }
});
