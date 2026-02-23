import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import Svg, { Rect, Text as SvgText, Defs, LinearGradient, Stop } from 'react-native-svg';
import { MaterialIcons } from '@expo/vector-icons';

export default function Card5Bars({ data = [80, 60, 40] }: { data?: number[] }) {
  const barW = 32;
  return (
    <View style={styles.card}>
      <BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFillObject} />
      <View style={styles.headerRow}>
        <Text style={styles.title}>Volume Bars</Text>
        <MaterialIcons name="equalizer" size={18} color="#6AF3FF" />
      </View>
      <Svg width={220} height={140} viewBox="0 0 220 140">
        <Defs>
          <LinearGradient id="bars" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#6AF3FF" stopOpacity="0.95" />
            <Stop offset="100%" stopColor="#2563EB" stopOpacity="0.8" />
          </LinearGradient>
        </Defs>
        {data.map((v, i) => {
          const x = 24 + i * (barW + 16);
          const h = (v / 100) * 90;
          return (
            <React.Fragment key={i}>
              <Rect x={x} y={110 - h} width={barW} height={h} fill="url(#bars)" rx={10} />
              <SvgText x={x + barW/2} y={126} fontSize={10} fill="#cbd5e1" textAnchor="middle">{v}</SvgText>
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
