import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import Svg, { Rect, Circle, Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import { MaterialIcons } from '@expo/vector-icons';

export default function Card1Dinosaur({ weight }: { weight: number }) {
  // Simple illustrative dinosaur made from SVG shapes, size scales with weight
  const scale = Math.max(0.6, Math.min(1.4, weight / 120));
  return (
    <View style={styles.card}>
      <BlurView intensity={35} tint="dark" style={StyleSheet.absoluteFillObject} />
      <View style={styles.headerRow}>
        <Text style={styles.title}>The Beast</Text>
        <MaterialIcons name="whatshot" size={18} color="#6AF3FF" />
      </View>
      <Svg width={220} height={140} viewBox="0 0 220 140">
        <Defs>
          <LinearGradient id="beast" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor="#6AF3FF" stopOpacity="0.9" />
            <Stop offset="100%" stopColor="#3B82F6" stopOpacity="0.7" />
          </LinearGradient>
          <LinearGradient id="orb" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#A5F3FC" stopOpacity="0.9" />
            <Stop offset="100%" stopColor="#2563EB" stopOpacity="0.7" />
          </LinearGradient>
        </Defs>
        <Rect x={20} y={64} width={110 * scale} height={28} rx={12} fill="url(#beast)" opacity={0.9} />
        <Circle cx={150} cy={70} r={22 * scale} fill="url(#orb)" opacity={0.9} />
        <Path d="M16 78 C40 40, 110 34, 150 62" stroke="#6AF3FF" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.85} />
        <Path d="M152 60 L184 48 L194 54" stroke="#A5F3FC" strokeWidth={2} fill="none" strokeLinecap="round" />
      </Svg>
      <Text style={styles.subtitle}>{weight} kg</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: 280, backgroundColor: 'rgba(255,255,255,0.05)', padding: 16, borderRadius: 24, borderWidth: 1, borderColor: 'rgba(106,243,255,0.2)', overflow: 'hidden' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  title: { color: '#E9EEFF', fontWeight: '800', fontSize: 16 },
  subtitle: { color: '#A5B4D6', marginTop: 8, fontWeight: '700' }
});
