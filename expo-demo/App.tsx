import React, { useMemo, useRef, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Svg, { Circle, Line, Polygon, SvgUri, Text as SvgText } from 'react-native-svg';
import ViewShot from 'react-native-view-shot';

// Data models
export type WorkoutSession = {
  workoutName: string;
  exercises: { name: string; weight: number; sets: number; reps: number }[];
  totalVolume: number;
};

type Stage = 'form' | 'cards';
type MuscleKey = 'Chest' | 'Back' | 'Legs' | 'Shoulders' | 'Arms' | 'Core';

type MappedImage = {
  label: string;
  url: string;
};

const COLORS = {
  base: '#000000',
  card: '#0B1222',
  border: '#1E293B',
  text: '#FFFFFF',
  muted: '#94A3B8',
  accent: '#00A3FF',
  gold: '#FFD700',
};

const CARD_SIZE = 1080;
const PREVIEW = 320; // scaled preview; capture remains 1080 via ViewShot

const MUSCLE_MAP: Record<string, Partial<Record<MuscleKey, number>>> = {
  bench: { Chest: 100, Shoulders: 40, Arms: 30 },
  press: { Chest: 50, Shoulders: 80, Arms: 40 },
  squat: { Legs: 120, Core: 40, Back: 30 },
  deadlift: { Back: 120, Legs: 80, Core: 50 },
  row: { Back: 100, Arms: 40, Core: 20 },
  curl: { Arms: 120 },
  dip: { Chest: 80, Arms: 60, Shoulders: 20 },
  default: { Chest: 40, Back: 40, Legs: 40, Shoulders: 30, Arms: 30, Core: 30 },
};

const mapImage = (volume: number): MappedImage => {
  if (volume < 1000) return { label: 'Motorbike', url: 'https://illustrations.popsy.co/amber/bicycle.svg' };
  if (volume <= 4000) return { label: 'SUV', url: 'https://illustrations.popsy.co/amber/car.svg' };
  if (volume <= 8000) return { label: 'African Elephant', url: 'https://illustrations.popsy.co/amber/elephant.svg' };
  return { label: 'Space Rocket', url: 'https://illustrations.popsy.co/amber/rocket.svg' };
};

export default function App() {
  const [stage, setStage] = useState<Stage>('form');
  const [workoutName, setWorkoutName] = useState('Push Day');
  const [userName, setUserName] = useState('@athlete');
  const [inputs, setInputs] = useState([
    { name: 'Bench Press', weight: '120', sets: '4', reps: '8' },
    { name: 'Overhead Press', weight: '60', sets: '3', reps: '10' },
  ]);

  const session: WorkoutSession = useMemo(() => {
    const exercises = inputs.map(ex => ({
      name: ex.name,
      weight: Number(ex.weight) || 0,
      sets: Number(ex.sets) || 0,
      reps: Number(ex.reps) || 0,
    }));
    const totalVolume = exercises.reduce((acc, ex) => acc + ex.sets * ex.weight * ex.reps, 0);
    return { workoutName, exercises, totalVolume };
  }, [inputs, workoutName]);

  const mapped = useMemo(() => mapImage(session.totalVolume), [session.totalVolume]);
  const radar = useMemo(() => buildRadar(session.exercises), [session.exercises]);
  const hasPR = useMemo(() => session.exercises.some(ex => ex.weight > 100), [session.exercises]);
  const cardRefs = useRef<Array<ViewShot | null>>([]);

  const cards = useMemo(() => buildCards(session, userName, mapped, radar, hasPR), [session, userName, mapped, radar, hasPR]);

  if (stage === 'cards') {
    return (
      <View style={styles.screen}>
        <View style={styles.headerRow}>
          <Text style={styles.heading}>Generated Cards</Text>
          <Text style={styles.link} onPress={() => setStage('form')}>Edit Data</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingVertical: 12 }}>
          {cards.map((card, idx) => (
            <View key={card.key} style={styles.previewShell}>
              <ViewShot ref={ref => { cardRefs.current[idx] = ref; }} style={styles.captureSurface} options={{ format: 'png', quality: 0.98 }}>
                {card.render()}
              </ViewShot>
            </View>
          ))}
        </ScrollView>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ paddingBottom: 32 }}>
      <Text style={styles.heading}>Workout Builder</Text>
      <Text style={styles.subhead}>Enter your workout then generate 6 cards</Text>

      <View style={styles.inputCard}>
        <Text style={styles.label}>Workout Name</Text>
        <TextInput
          style={styles.textInput}
          value={workoutName}
          onChangeText={setWorkoutName}
          placeholder="Push Day"
          placeholderTextColor={COLORS.muted}
        />
        <Text style={styles.label}>User Name</Text>
        <TextInput
          style={styles.textInput}
          value={userName}
          onChangeText={setUserName}
          placeholder="@handle"
          placeholderTextColor={COLORS.muted}
        />
      </View>

      {inputs.map((ex, idx) => (
        <View key={idx} style={styles.inputCard}>
          <Text style={styles.label}>Exercise {idx + 1}</Text>
          <TextInput
            style={styles.textInput}
            value={ex.name}
            onChangeText={v => update(idx, 'name', v)}
            placeholder="Bench Press"
            placeholderTextColor={COLORS.muted}
          />
          <View style={styles.rowSplit}>
            <TextInput
              style={styles.textInput}
              value={ex.weight}
              onChangeText={v => update(idx, 'weight', v)}
              keyboardType="numeric"
              placeholder="Weight"
              placeholderTextColor={COLORS.muted}
            />
            <TextInput
              style={styles.textInput}
              value={ex.sets}
              onChangeText={v => update(idx, 'sets', v)}
              keyboardType="numeric"
              placeholder="Sets"
              placeholderTextColor={COLORS.muted}
            />
            <TextInput
              style={styles.textInput}
              value={ex.reps}
              onChangeText={v => update(idx, 'reps', v)}
              keyboardType="numeric"
              placeholder="Reps"
              placeholderTextColor={COLORS.muted}
            />
          </View>
        </View>
      ))}

      <Text style={styles.primaryButton} onPress={() => setStage('cards')}>Generate</Text>
    </ScrollView>
  );

  function update(idx: number, key: keyof typeof inputs[number], value: string) {
    setInputs(prev => prev.map((item, i) => (i === idx ? { ...item, [key]: value } : item)));
  }
}

const buildCards = (
  session: WorkoutSession,
  userName: string,
  mapped: MappedImage,
  radar: { points: string },
  hasPR: boolean,
) => {
  const { workoutName, totalVolume, exercises } = session;

  const header = (children: React.ReactNode, key: string) => (
    <CardFrame key={key} workoutName={workoutName} userName={userName}>
      {children}
    </CardFrame>
  );

  return [
    {
      key: 'volume',
      render: () => header(
        <View style={styles.centerBlock}>
          <Text style={styles.titleLabel}>Total Weight (kg)</Text>
          <Text style={styles.volume}>{Math.round(totalVolume)} kg</Text>
        </View>,
        'volume',
      ),
    },
    {
      key: 'object',
      render: () => header(
        <View style={styles.centerBlock}>
          <ImageRemote uri={mapped.url} label={mapped.label} size={520} />
          <Text style={styles.volume}>Weight of 1 {mapped.label}</Text>
          <Text style={styles.muted}>Total load ≈ that object</Text>
        </View>,
        'object',
      ),
    },
    {
      key: 'summary',
      render: () => header(
        <View style={{ gap: 12, width: '100%' }}>
          <Text style={styles.titleLabel}>Exercises</Text>
          {exercises.map((ex, idx) => (
            <Text key={idx} style={styles.summaryLine}>
              {ex.sets}x {ex.weight}kg {ex.name} @ {ex.reps} reps
            </Text>
          ))}
        </View>,
        'summary',
      ),
    },
    {
      key: 'radar',
      render: () => header(
        <Svg width={CARD_SIZE} height={CARD_SIZE}>
          {[0.3, 0.6, 1].map((t, i) => (
            <Circle key={t} cx={CARD_SIZE / 2} cy={CARD_SIZE / 2} r={360 * t} stroke={COLORS.border} strokeWidth={i === 2 ? 3 : 1} fill="none" />
          ))}
          {(['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core'] as MuscleKey[]).map((muscle, i) => {
            const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
            const x = CARD_SIZE / 2 + 380 * Math.cos(angle);
            const y = CARD_SIZE / 2 + 380 * Math.sin(angle);
            const lx = CARD_SIZE / 2 + 440 * Math.cos(angle);
            const ly = CARD_SIZE / 2 + 440 * Math.sin(angle);
            return (
              <React.Fragment key={muscle}>
                <Line x1={CARD_SIZE / 2} y1={CARD_SIZE / 2} x2={x} y2={y} stroke={COLORS.border} strokeWidth={2} />
                <SvgText x={lx} y={ly} fill={COLORS.text} fontSize={40} fontWeight="800" textAnchor="middle">{muscle}</SvgText>
              </React.Fragment>
            );
          })}
          <Polygon points={radar.points} fill="rgba(0,163,255,0.2)" stroke={COLORS.accent} strokeWidth={6} />
        </Svg>,
        'radar',
      ),
    },
    {
      key: 'pr',
      render: () => header(
        <View style={styles.centerBlock}>
          {hasPR ? (
            <View style={styles.prBadge}>
              <Text style={styles.prText}>HEAVY LIFTER</Text>
            </View>
          ) : null}
          <Text style={[styles.volume, { color: hasPR ? COLORS.gold : COLORS.text }]}>{Math.max(...exercises.map(e => e.weight || 0)).toFixed(0)} kg</Text>
          <Text style={styles.muted}>Top single-set load</Text>
        </View>,
        'pr',
      ),
    },
    {
      key: 'bio',
      render: () => header(
        <View style={styles.centerBlock}>
          <Text style={styles.titleLabel}>Athlete Bio</Text>
          <Text style={styles.volume}>{userName}</Text>
          <Text style={styles.muted}>Session: {workoutName}</Text>
          <Text style={styles.muted}>Exercises: {exercises.length}</Text>
          <Text style={styles.muted}>Total Volume: {Math.round(totalVolume)} kg</Text>
          <Text style={styles.muted}>Heaviest: {Math.max(...exercises.map(e => e.weight || 0)).toFixed(0)} kg</Text>
        </View>,
        'bio',
      ),
    },
  ];
};

const buildRadar = (exercises: WorkoutSession['exercises']) => {
  const loads: Record<MuscleKey, number> = { Chest: 0, Back: 0, Legs: 0, Shoulders: 0, Arms: 0, Core: 0 };
  exercises.forEach(ex => {
    const key = ex.name.toLowerCase();
    const match = Object.entries(MUSCLE_MAP).find(([k]) => key.includes(k))?.[1] || MUSCLE_MAP.default;
    Object.entries(match).forEach(([m, score]) => {
      loads[m as MuscleKey] += (score || 0) * ex.sets;
    });
  });
  const maxLoad = Math.max(...Object.values(loads), 1);
  const points = (['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core'] as MuscleKey[])
    .map((muscle, i) => {
      const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
      const r = 360 * (loads[muscle] / maxLoad);
      const x = CARD_SIZE / 2 + r * Math.cos(angle);
      const y = CARD_SIZE / 2 + r * Math.sin(angle);
      return `${x},${y}`;
    })
    .join(' ');
  return { points };
};

const ImageRemote = ({ uri, size, label }: { uri: string; size: number; label: string }) => {
  const [failed, setFailed] = useState(false);
  return (
    <View style={{ width: size, height: size, marginBottom: 16 }}>
      <View style={{ flex: 1, backgroundColor: '#0F172A', borderRadius: 24, overflow: 'hidden' }}>
        {!failed ? (
          <SvgUri width="100%" height="100%" uri={uri} onError={() => setFailed(true)} />
        ) : (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: COLORS.muted, fontWeight: '800', textAlign: 'center' }}>{label}</Text>
          </View>
        )}
      </View>
    </View>
  );
};

const CardFrame = ({ workoutName, userName, children }: { workoutName: string; userName: string; children: React.ReactNode }) => (
  <View style={styles.card}>
    <View style={styles.cardTop}>
      <Text style={styles.cardTopText}>{workoutName}</Text>
      <Text style={styles.cardTopText}>{userName}</Text>
    </View>
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>{children}</View>
    <Text style={styles.watermark}>Vpulz</Text>
  </View>
);

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.base, paddingHorizontal: 12, paddingTop: 16 },
  heading: { color: COLORS.text, fontSize: 26, fontWeight: '900' },
  subhead: { color: COLORS.muted, marginTop: 4 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  link: { color: COLORS.accent, fontWeight: '800' },
  inputCard: { backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border, padding: 14, marginTop: 12 },
  label: { color: COLORS.muted, fontWeight: '700', marginBottom: 6 },
  textInput: { backgroundColor: '#0F172A', color: COLORS.text, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, borderWidth: 1, borderColor: COLORS.border, marginBottom: 10 },
  rowSplit: { flexDirection: 'row', gap: 10 },
  primaryButton: { backgroundColor: COLORS.accent, color: COLORS.text, textAlign: 'center', paddingVertical: 16, borderRadius: 14, fontWeight: '900', marginTop: 16, fontSize: 16 },
  previewShell: { width: PREVIEW, aspectRatio: 1, marginRight: 12, overflow: 'hidden' },
  captureSurface: { width: CARD_SIZE, height: CARD_SIZE, transform: [{ scale: PREVIEW / CARD_SIZE }], alignSelf: 'flex-start' },
  card: { flex: 1, backgroundColor: COLORS.card, borderRadius: 32, borderWidth: 1, borderColor: COLORS.border, padding: 40 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTopText: { color: COLORS.text, fontWeight: '800', fontSize: 24 },
  watermark: { position: 'absolute', bottom: 24, left: 32, color: '#1B2638', fontWeight: '900', letterSpacing: 6 },
  titleLabel: { color: COLORS.muted, fontSize: 18, fontWeight: '800' },
  volume: { color: COLORS.text, fontSize: 80, fontWeight: '900', textAlign: 'center' },
  muted: { color: COLORS.muted, textAlign: 'center' },
  summaryLine: { color: COLORS.text, fontSize: 24, fontWeight: '900' },
  centeredContent: { alignItems: 'center', gap: 12 },
  centerBlock: { alignItems: 'center', gap: 12 },
  prBadge: { backgroundColor: '#1A2235', borderColor: COLORS.gold, borderWidth: 1, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 16 },
  prText: { color: COLORS.gold, fontWeight: '900', fontSize: 20 },
});
