import React, { forwardRef, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

const { width } = Dimensions.get('window');
const CARD_SIZE = Math.round(width * 0.9);

interface CardProps {
  data: Record<string, any>;
  onReadyChange?: (ready: boolean) => void;
}

const MUSCLES = [
  { name: 'Chest', value: 40 },
  { name: 'Back', value: 25 },
  { name: 'Legs', value: 35 },
];

const BodySilhouette: React.FC = () => (
  <Svg width={180} height={220}>
    <Circle cx={90} cy={110} r={90} fill="rgba(55,184,106,0.08)" />
    <Circle cx={90} cy={30} r={18} fill="#2B3038" />
    <Path
      d="M 70 50 C 75 70, 70 90, 65 110 L 60 160 L 70 200 L 90 200 L 90 140 L 100 140 L 100 200 L 120 200 L 130 160 L 125 110 C 120 90, 115 70, 110 50 Z"
      fill="#2B3038"
    />
    <Rect x={70} y={70} width={40} height={26} fill="#37B86A" opacity={0.8} />
    <Rect x={68} y={105} width={44} height={22} fill="#37B86A" opacity={0.6} />
    <Rect x={70} y={150} width={40} height={28} fill="#37B86A" opacity={0.7} />
  </Svg>
);

const Card2CleanMetricsGrid = forwardRef<View, CardProps>(({ onReadyChange }, ref) => {
  useEffect(() => {
    onReadyChange?.(true);
  }, [onReadyChange]);

  return (
    <View ref={ref} style={styles.card} collapsable={false}>
      <Text style={styles.label}>BODY IMPACT</Text>

      <View style={styles.bodyContainer}>
        <BodySilhouette />
      </View>

      <View style={styles.listContainer}>
        {MUSCLES.map((item) => (
          <View key={item.name} style={styles.row}>
            <View style={styles.rowHeader}>
              <Text style={styles.rowLabel}>{item.name}</Text>
              <Text style={styles.rowValue}>{item.value}%</Text>
            </View>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${item.value}%` }]} />
            </View>
          </View>
        ))}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    alignSelf: 'center',
    backgroundColor: '#121519',
    borderRadius: 24,
    padding: 24,
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 12,
    color: '#7B8088',
    letterSpacing: 2,
    fontWeight: '600',
  },
  bodyContainer: {
    alignItems: 'center',
  },
  listContainer: {
    gap: 10,
  },
  row: {
    gap: 6,
  },
  rowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rowLabel: {
    fontSize: 14,
    color: '#D6D8DD',
    fontWeight: '600',
  },
  rowValue: {
    fontSize: 14,
    color: '#D6D8DD',
    fontWeight: '600',
  },
  barTrack: {
    height: 8,
    backgroundColor: '#1F242C',
    borderRadius: 4,
    overflow: 'hidden',
  },
  barFill: {
    height: 8,
    backgroundColor: '#37B86A',
    borderRadius: 4,
  },
});

export default Card2CleanMetricsGrid;
