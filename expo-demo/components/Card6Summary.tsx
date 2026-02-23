import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function Card6Summary({ metrics = { strength: 90, endurance: 70 } }: any) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Summary</Text>
        <MaterialIcons name="assignment" size={18} color="#3B82F6" />
      </View>
      <View style={styles.row}><Text style={styles.k}>Strength:</Text><Text style={styles.v}>{metrics.strength}</Text></View>
      <View style={styles.row}><Text style={styles.k}>Endurance:</Text><Text style={styles.v}>{metrics.endurance}</Text></View>
      <View style={styles.row}><Text style={styles.k}>Power:</Text><Text style={styles.v}>{metrics.power ?? 80}</Text></View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: 170, backgroundColor: '#061126', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#0b1220' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  title: { color: '#fff', fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  k: { color: '#9ca3af' },
  v: { color: '#fff', fontWeight: '700' }
});
