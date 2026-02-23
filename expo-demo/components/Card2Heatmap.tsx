import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import Svg, { Path, Circle, Line, Defs, RadialGradient, Stop } from 'react-native-svg';
import { MaterialIcons } from '@expo/vector-icons';

export default function Card2Heatmap({ distribution }: { distribution: Record<string, number> }) {
  const accent = '#6AF3FF';
  const inactive = '#0f172a';
  const glow = (v: number) => Math.min(1, v * 2.2);
  return (
    <View style={styles.card}>
      <BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFillObject} />
      <View style={styles.headerRow}>
        <Text style={styles.title}>Anatomical Heatmap</Text>
        <MaterialIcons name="medical-services" size={18} color={accent} />
      </View>
      <Svg width={220} height={200} viewBox="0 0 220 200">
        <Defs>
          <RadialGradient id="glow" cx="50%" cy="30%" rx="60%" ry="60%">
            <Stop offset="0%" stopColor="#6AF3FF" stopOpacity="0.5" />
            <Stop offset="100%" stopColor="#020617" stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Path d="M110 28 C132 34 140 60 142 88 C144 120 136 142 110 150 C84 142 76 120 78 88 C80 60 88 34 110 28 Z" fill={inactive} stroke="#1f2a3d" strokeWidth={1} />
        <Path d="M92 92 L84 150" stroke="rgba(106,243,255,0.6)" strokeWidth={2} strokeLinecap="round" opacity={glow(distribution.legs || 0)} />
        <Path d="M126 92 L134 150" stroke="rgba(106,243,255,0.6)" strokeWidth={2} strokeLinecap="round" opacity={glow(distribution.legs || 0)} />
        <Path d="M110 50 C120 62 122 78 110 92 C98 78 100 62 110 50 Z" fill="rgba(106,243,255,0.25)" opacity={glow(distribution.back || 0)} />
        <Line x1="72" y1="78" x2="48" y2="110" stroke="rgba(106,243,255,0.45)" strokeWidth={3} strokeLinecap="round" opacity={glow(distribution.arms || 0)} />
        <Line x1="148" y1="78" x2="172" y2="110" stroke="rgba(106,243,255,0.45)" strokeWidth={3} strokeLinecap="round" opacity={glow(distribution.arms || 0)} />
        <Circle cx={110} cy={70} r={8} fill="url(#glow)" opacity={glow(distribution.core || 0.2)} />
        <Circle cx={92} cy={94} r={6} fill="rgba(106,243,255,0.35)" opacity={glow(distribution.legs || 0)} />
        <Circle cx={128} cy={94} r={6} fill="rgba(106,243,255,0.35)" opacity={glow(distribution.legs || 0)} />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: 280, backgroundColor: 'rgba(255,255,255,0.05)', padding: 16, borderRadius: 24, borderWidth: 1, borderColor: 'rgba(106,243,255,0.2)', overflow: 'hidden' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  title: { color: '#E9EEFF', fontWeight: '800', fontSize: 16 }
});
