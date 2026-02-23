import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { MaterialIcons } from '@expo/vector-icons';

export default function Card4Gauge({ value = 75 }: { value?: number }) {
  const angle = (value / 100) * Math.PI; // half circle gauge
  const r = 48;
  const cx = 80;
  const cy = 90;
  const x = cx + r * Math.cos(Math.PI - angle);
  const y = cy - r * Math.sin(Math.PI - angle);
  const d = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;
  const needle = `M ${cx} ${cy} L ${x} ${y}`;
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Power Gauge</Text>
        <MaterialIcons name="flash-on" size={18} color="#3B82F6" />
      </View>
      <Svg width={170} height={120} viewBox="0 0 170 120">
        <Path d={d} stroke="#0f172a" strokeWidth={12} fill="none" />
        <Path d={d} stroke="#3B82F6" strokeWidth={10} strokeLinecap="round" fill="none" strokeDasharray={`${Math.max(0, value/100*314)} 314`} />
        <Path d={needle} stroke="#fff" strokeWidth={2} />
        <Circle cx={cx} cy={cy} r={4} fill="#fff" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: 170, backgroundColor: '#061126', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#0b1220' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  title: { color: '#fff', fontWeight: '700' }
});
