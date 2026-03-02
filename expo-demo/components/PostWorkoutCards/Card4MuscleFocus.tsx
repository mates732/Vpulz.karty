import React, { forwardRef, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Svg, { Line, Path } from 'react-native-svg';

const { width } = Dimensions.get('window');
const CARD_SIZE = Math.round(width * 0.9);

interface CardProps {
  data: Record<string, any>;
  onReadyChange?: (ready: boolean) => void;
}

const buildLinePath = (values: number[], width: number, height: number) => {
  if (!values.length) return '';
  const step = values.length === 1 ? 0 : width / (values.length - 1);
  const maxValue = Math.max(...values, 1);
  return values
    .map((v, i) => {
      const x = i * step;
      const y = height - (v / maxValue) * height;
      return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
    })
    .join(' ');
};

const Card4MuscleFocus = forwardRef<View, CardProps>(({ data, onReadyChange }, ref) => {
  useEffect(() => {
    onReadyChange?.(true);
  }, [onReadyChange]);

  const series = useMemo(() => {
    if (Array.isArray(data.VOLUME_CHART_DATA) && data.VOLUME_CHART_DATA.length) {
      return data.VOLUME_CHART_DATA.map((v: any) => Number(v) || 0);
    }
    const total = Number(data.TOTAL_VOLUME) || 1000;
    return [total * 0.6, total * 0.7, total * 0.8, total * 0.75, total * 0.9, total];
  }, [data.TOTAL_VOLUME, data.VOLUME_CHART_DATA]);

  const chartWidth = CARD_SIZE - 48;
  const chartHeight = 160;
  const path = buildLinePath(series, chartWidth, chartHeight);

  return (
    <View ref={ref} style={styles.card} collapsable={false}>
      <Text style={styles.label}>INTENSITY CURVE</Text>

      <View style={styles.chartContainer}>
        <Svg width={chartWidth} height={chartHeight}>
          <Line x1={0} y1={chartHeight} x2={chartWidth} y2={chartHeight} stroke="rgba(255,255,255,0.12)" strokeWidth={1} />
          <Line x1={0} y1={0} x2={0} y2={chartHeight} stroke="rgba(255,255,255,0.12)" strokeWidth={1} />
          <Path d={path} stroke="#FFFFFF" strokeWidth={2} fill="none" />
        </Svg>
      </View>

      <View style={styles.metricsRow}>
        <View style={styles.metricItem}>
          <Text style={styles.metricValue}>{data.DURATION}</Text>
          <Text style={styles.metricLabel}>Duration</Text>
        </View>
        <View style={styles.metricItem}>
          <Text style={styles.metricValue}>{data.CALORIES}</Text>
          <Text style={styles.metricLabel}>Calories</Text>
        </View>
        <View style={styles.metricItem}>
          <Text style={styles.metricValue}>{data.TOTAL_SETS}</Text>
          <Text style={styles.metricLabel}>Sets</Text>
        </View>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    alignSelf: 'center',
    backgroundColor: '#101827',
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
  chartContainer: {
    alignItems: 'center',
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricItem: {
    alignItems: 'center',
    flex: 1,
  },
  metricValue: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  metricLabel: {
    fontSize: 12,
    color: '#7B8088',
    fontWeight: '600',
    marginTop: 4,
  },
});

export default Card4MuscleFocus;
