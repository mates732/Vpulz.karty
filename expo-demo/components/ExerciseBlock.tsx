import React, { useState, useRef } from 'react';
import { View, Text, Pressable, TextInput, StyleSheet, LayoutAnimation, Platform, UIManager } from 'react-native';
import SwipeableRow from './SwipeableRow';
import { Feather } from '@expo/vector-icons';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export type SetInput = { reps: string; weight: string; notes: string };
export type ExerciseInput = { name: string; sets: SetInput[] };

export default function ExerciseBlock({
  exercise,
  index,
  expanded,
  onToggle,
  onSetChange,
  onAddSet,
  onDeleteSet,
  totalVolume
}: {
  exercise: ExerciseInput;
  index: number;
  expanded: boolean;
  onToggle: (idx: number) => void;
  onSetChange: (exIdx: number, setIdx: number, key: keyof SetInput, value: string) => void;
  onAddSet: (exIdx: number) => void;
  onDeleteSet: (exIdx: number, setIdx: number) => void;
  totalVolume: number;
}) {
  return (
    <View style={[styles.block, expanded && styles.expandedBlock]}>
      <Pressable style={styles.header} onPress={() => { LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut); onToggle(index); }}>
        <Text style={styles.name}>{exercise.name}</Text>
        <View style={styles.headerRight}>
          <Text style={styles.meta}>{exercise.sets.length} sets</Text>
          <Text style={styles.meta}>{totalVolume} kg</Text>
          <Feather name={expanded ? 'chevron-up' : 'chevron-down'} size={18} color="#00D1FF" />
        </View>
      </Pressable>
      {expanded && (
        <View style={styles.setsList}>
          {exercise.sets.map((set, setIdx) => (
            <SwipeableRow key={setIdx} onDelete={() => onDeleteSet(index, setIdx)}>
              <View style={styles.setRow}>
                <Text style={styles.setLabel}>Set {setIdx + 1}</Text>
                <TextInput
                  style={styles.input}
                  value={set.reps}
                  onChangeText={v => onSetChange(index, setIdx, 'reps', v)}
                  keyboardType="numeric"
                  placeholder="Reps"
                  placeholderTextColor="#8BA2C2"
                />
                <TextInput
                  style={styles.input}
                  value={set.weight}
                  onChangeText={v => onSetChange(index, setIdx, 'weight', v)}
                  keyboardType="numeric"
                  placeholder="Weight"
                  placeholderTextColor="#8BA2C2"
                />
                <TextInput
                  style={[styles.input, { flex: 2 }]}
                  value={set.notes}
                  onChangeText={v => onSetChange(index, setIdx, 'notes', v)}
                  placeholder="Notes"
                  placeholderTextColor="#8BA2C2"
                />
              </View>
            </SwipeableRow>
          ))}
          <Pressable style={styles.addSetBtn} onPress={() => onAddSet(index)}>
            <Feather name="plus-circle" size={18} color="#00D1FF" />
            <Text style={styles.addSetText}>Add set</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    backgroundColor: '#131A2C',
    borderRadius: 14,
    marginBottom: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#22304D',
    overflow: 'hidden',
  },
  expandedBlock: {
    backgroundColor: '#18213A',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 36,
  },
  name: {
    color: '#E5ECF5',
    fontWeight: '700',
    fontSize: 16,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  meta: {
    color: '#8BA2C2',
    fontSize: 13,
    marginHorizontal: 4,
  },
  setsList: {
    marginTop: 8,
    gap: 6,
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  setLabel: {
    color: '#8BA2C2',
    fontSize: 13,
    width: 44,
  },
  input: {
    backgroundColor: '#0F172A',
    color: '#E5ECF5',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    fontSize: 14,
    minWidth: 48,
    flex: 1,
    marginHorizontal: 2,
  },
  addSetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    alignSelf: 'flex-start',
    gap: 4,
  },
  addSetText: {
    color: '#00D1FF',
    fontWeight: '600',
    fontSize: 14,
  },
});
