import React, { useMemo, useState, useEffect } from 'react';
import {
  ScrollView,
  View,
  Button,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  Image,
  ActivityIndicator,
  ImageSourcePropType,
} from 'react-native';
import ShareCardContent from '../components/ShareCardContent';
import VpulzShareCard, { WorkoutData as VpulzWorkoutData, MuscleGroup as VpulzMuscleGroup } from '../components/VpulzShareCard';
import Card1Dinosaur from '../components/Card1Dinosaur';
import Card2Heatmap from '../components/Card2Heatmap';
import Card3Radar from '../components/Card3Radar';
import Card4Gauge from '../components/Card4Gauge';
import Card5Bars from '../components/Card5Bars';
import Card6Summary from '../components/Card6Summary';
import { DEFAULT_WORKOUT_STATE, WorkoutState } from '../types/workoutState';
import SessionStore from '../services/SessionStore';
// We'll fetch last_session.json from a local HTTP server (optional)

const LOCAL_CARD_IMAGES: ImageSourcePropType[] = new Array(6).fill(require('../assets/vpulz_share_card.png'));

const buildServerCards = (baseUrl: string | null): ImageSourcePropType[] => {
  if (!baseUrl) return LOCAL_CARD_IMAGES;
  const clean = baseUrl.replace(/\/$/, '');
  return [
    `${clean}/card1_hero.png`,
    `${clean}/card2_stats.png`,
    `${clean}/card3_radar.png`,
    `${clean}/card4_list.png`,
    `${clean}/card5_muscle.png`,
    `${clean}/card6_summary.png`,
  ].map(uri => ({ uri }));
};


export default function SandboxShareCardScreen() {
  const buildLabel = 'Sandbox v2.1';
  const [state, setState] = useState<WorkoutState>(DEFAULT_WORKOUT_STATE);
  const [serverUrl, setServerUrl] = useState<string>('http://192.168.1.100:8000');
  const [exportedSession, setExportedSession] = useState<any | null>(null);
  const [sessionHistory, setSessionHistory] = useState<any[]>([]);
  const [loadingSession, setLoadingSession] = useState(false);
  const [sessionError, setSessionError] = useState<string | null>(null);
  const [durationMinutes, setDurationMinutes] = useState<string>('60');
  const [rpe, setRpe] = useState<string>('7');
  const [userId, setUserId] = useState<string>('demo-user');
  const [apiKey, setApiKey] = useState<string>('dev-key');
  const [localWorkoutSets, setLocalWorkoutSets] = useState({
    squat: [{ reps: '5', weight: '120' }],
    bench: [{ reps: '5', weight: '100' }],
  });
  const [cardSources, setCardSources] = useState<ImageSourcePropType[]>(LOCAL_CARD_IMAGES);
  const [viewMode, setViewMode] = useState<'workout' | 'loading' | 'overview'>('workout');

  const volumeValue = state.totalVolume.toString();
  const topLiftValue = state.topLiftWeight.toString();

  const handleNumberChange = (key: keyof WorkoutState, value: string) => {
    const num = parseFloat(value) || 0;
    setState(prev => ({ ...prev, [key]: num }));
  };

  const handleIntensityChange = (index: number, value: string) => {
    const num = parseFloat(value) || 0;
    setState(prev => ({
      ...prev,
      muscleGroups: prev.muscleGroups.map((g, i) => i === index ? { ...g, intensity: num } : g),
    }));
  };

  const workout = useMemo(() => state, [state]);

  const normalizedDistribution = useMemo(() => {
    const base = { back: 0, legs: 0, chest: 0, arms: 0, core: 0, shoulders: 0 };
    const total = state.muscleGroups.reduce((sum, g) => sum + Math.max(0, g.intensity), 0) || 1;
    state.muscleGroups.forEach(g => {
      const key = g.name.toLowerCase();
      if (key in base) {
        // @ts-expect-error narrowed via runtime check
        base[key] = Math.max(0, g.intensity) / total;
      }
    });
    return base;
  }, [state.muscleGroups]);

  const radarMetrics = useMemo(() => {
    const sessionCount = sessionHistory.length;
    const durationVal = Number(durationMinutes) || 0;
    const rpeVal = Number(rpe) || 0;
    return {
      Strength: Math.min(100, Math.round(state.topLiftWeight)),
      Volume: Math.min(100, Math.round(state.totalVolume / 15)),
      Consistency: Math.min(100, 30 + sessionCount * 5),
      Recovery: Math.max(10, Math.min(100, 100 - rpeVal * 6 + Math.min(20, durationVal / 2))),
    };
  }, [durationMinutes, rpe, sessionHistory.length, state.topLiftWeight, state.totalVolume]);

  const gaugeValue = useMemo(() => {
    const total = state.muscleGroups.reduce((sum, g) => sum + Math.max(0, g.intensity), 0);
    const avg = state.muscleGroups.length ? total / state.muscleGroups.length : 0;
    const rpeVal = Number(rpe) || 0;
    return Math.max(0, Math.min(100, avg * 12 - rpeVal));
  }, [rpe, state.muscleGroups]);

  const barData = useMemo(() => {
    const values = state.muscleGroups.map(g => Math.max(0, g.intensity));
    const max = Math.max(1, ...values);
    return values.slice(0, 5).map(v => Math.round((v / max) * 100));
  }, [state.muscleGroups]);

  const summaryMetrics = useMemo(() => {
    const durationVal = Number(durationMinutes) || 0;
    const rpeVal = Number(rpe) || 0;
    return {
      strength: Math.min(100, Math.round(state.topLiftWeight)),
      endurance: Math.min(100, Math.round(durationVal * 1.2)),
      power: Math.max(10, Math.min(100, Math.round(state.totalVolume / 20 - rpeVal * 2))),
    };
  }, [durationMinutes, rpe, state.topLiftWeight, state.totalVolume]);

  const vpulzData = useMemo<VpulzWorkoutData>(() => {
    const totalSets = localWorkoutSets.squat.length + localWorkoutSets.bench.length;
    const exercises = [
      { name: 'Squat', sets: localWorkoutSets.squat.length },
      { name: 'Bench Press', sets: localWorkoutSets.bench.length },
    ];

    const standardGroups: VpulzMuscleGroup[] = ['Back', 'Legs', 'Chest', 'Arms', 'Core', 'Shoulders'];
    const sum = state.muscleGroups.reduce((acc, g) => acc + Math.max(0, g.intensity), 0) || 1;
    const distribution = standardGroups.reduce<Record<VpulzMuscleGroup, number>>((acc, key) => {
      const match = state.muscleGroups.find(g => g.name.toLowerCase() === key.toLowerCase());
      const value = match ? Math.max(0, match.intensity) / sum : 0;
      acc[key] = value;
      return acc;
    }, { Back: 0, Legs: 0, Chest: 0, Arms: 0, Core: 0, Shoulders: 0 });

    return {
      duration: '1h 09m',
      volume: Math.round(state.totalVolume),
      sets: totalSets,
      exercises,
      muscleDistribution: distribution,
      workoutIndex: 26,
      username: 'matyas',
      phase: 'Maintenance Phase',
      bodyweightKg: 120,
    };
  }, [localWorkoutSets.bench.length, localWorkoutSets.squat.length, state.muscleGroups, state.totalVolume]);

  const resetAll = () => {
    setState(DEFAULT_WORKOUT_STATE);
    setLocalWorkoutSets({
      squat: [{ reps: '5', weight: '120' }],
      bench: [{ reps: '5', weight: '100' }],
    });
    setExportedSession(null);
    setSessionError(null);
    setCardSources(LOCAL_CARD_IMAGES);
    setViewMode('workout');
    setDurationMinutes('60');
    setRpe('7');
  };

  useEffect(() => {
    (async () => {
      resetAll();
      const hist = await SessionStore.loadHistory();
      if (hist && Array.isArray(hist) && hist.length) setSessionHistory(hist);
    })();
  }, []);

  const fetchSession = async () => {
    setLoadingSession(true);
    setSessionError(null);
    setViewMode('loading');
    try {
      const url = serverUrl.replace(/\/$/, '') + '/last_session.json';
      const resp = await fetch(url);
      if (!resp.ok) throw new Error(`${resp.status} ${resp.statusText}`);
      const body = await resp.json();
      setExportedSession(body);
      setCardSources(buildServerCards(serverUrl));
      setViewMode('overview');
    } catch (err: any) {
      setExportedSession(null);
      setCardSources(LOCAL_CARD_IMAGES); // stay on bundled assets if fetch fails
      setSessionError(err.message || String(err));
      setViewMode('workout');
    } finally {
      setLoadingSession(false);
    }
  };

  const addSet = (lift: 'squat' | 'bench') => {
    setLocalWorkoutSets(prev => ({
      ...prev,
      [lift]: [...prev[lift], { reps: '5', weight: lift === 'squat' ? '100' : '90' }],
    }));
  };

  const updateSet = (lift: 'squat' | 'bench', idx: number, key: 'reps' | 'weight', value: string) => {
    setLocalWorkoutSets(prev => ({
      ...prev,
      [lift]: prev[lift].map((s, i) => (i === idx ? { ...s, [key]: value } : s)),
    }));
  };

  const removeLastSet = (lift: 'squat' | 'bench') => {
    setLocalWorkoutSets(prev => ({
      ...prev,
      [lift]: prev[lift].length > 1 ? prev[lift].slice(0, -1) : prev[lift],
    }));
  };

  const finishAndShowCard = async () => {
    setViewMode('loading');
    setSessionError(null);
    setLoadingSession(true);
    try {
      // Build a local session structure for display
      const workout = [
        { name: 'Squat', sets: localWorkoutSets.squat.map(s => ({ reps: Number(s.reps) || 0, weight: Number(s.weight) || 0 })) },
        { name: 'Bench Press', sets: localWorkoutSets.bench.map(s => ({ reps: Number(s.reps) || 0, weight: Number(s.weight) || 0 })) },
      ];
      const session = {
        userId,
        user: { height_cm: 198, weight_kg: 120, phase: 'MAINTENANCE' },
        workout,
        duration_minutes: Number(durationMinutes) || 0,
        rpe: Number(rpe) || 0,
      };
      setExportedSession(session);
      // do not auto-save to history; user can save intentionally

      // Default to bundled cards; server cards are only set after a successful fetchSession
      setCardSources(LOCAL_CARD_IMAGES);
      setTimeout(() => setViewMode('overview'), 500);
    } catch (err: any) {
      setSessionError(err.message || String(err));
      setCardSources(LOCAL_CARD_IMAGES);
      setViewMode('workout');
    } finally {
      setLoadingSession(false);
    }
  };

  const saveSessionToHistory = (session: any) => {
    const payload = { userId, ...session };
    setSessionHistory(prev => {
      const next = [payload, ...prev].slice(0, 50);
      // persist
      SessionStore.saveHistory(next).catch(() => {});
      return next;
    });
  };

  const syncSessionToServer = async (session: any) => {
    try {
      const url = serverUrl.replace(/\/$/, '') + '/save_session';
      const payload = { userId, ...session, user: session?.user || { height_cm: 198, weight_kg: 120, phase: 'MAINTENANCE' } };
      const resp = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey }, body: JSON.stringify(payload) });
      if (!resp.ok) throw new Error(`${resp.status} ${resp.statusText}`);
      return await resp.json();
    } catch (err: any) {
      throw err;
    }
  };

  const syncHistoryToServer = async () => {
    const clean = serverUrl.replace(/\/$/, '');
    for (const s of sessionHistory) {
      try {
        const payload = { userId, ...s };
        const resp = await fetch(clean + '/sessions', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey }, body: JSON.stringify(payload) });
        if (!resp.ok) throw new Error(`${resp.status}`);
      } catch (err) {
        throw err;
      }
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Sandbox — Share Card Preview</Text>
      <Text style={styles.subtitle}>{buildLabel} • Manually enter totals and muscle intensities; card updates instantly.</Text>

      <View style={styles.tabRow}>
        {[
          { key: 'workout', label: 'Workout' },
          { key: 'loading', label: 'Loading' },
          { key: 'overview', label: 'Overview' },
        ].map(tab => {
          const active = viewMode === tab.key;
          return (
            <Pressable
              key={tab.key}
              onPress={() => setViewMode(tab.key as typeof viewMode)}
              style={[styles.tab, active && styles.tabActive]}
            >
              <Text style={[styles.tabText, active && styles.tabTextActive]}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={{ marginTop: 12, marginBottom: 12 }}>
        <Text style={styles.formLabel}>Live card deck (6 styles) — swipe sideways</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingVertical: 8 }}>
          <Card1Dinosaur weight={state.topLiftWeight || 0} />
          <Card2Heatmap distribution={normalizedDistribution} />
          <Card3Radar metrics={radarMetrics} />
          <Card4Gauge value={gaugeValue} />
          <Card5Bars data={barData} />
          <Card6Summary metrics={summaryMetrics} />
        </ScrollView>
        <View style={styles.quickNavRow}>
          <Button title="Go to Loading" onPress={() => setViewMode('loading')} />
          <Button title="Go to Overview" onPress={() => setViewMode('overview')} />
        </View>
      </View>

      {viewMode === 'workout' && (
        <View style={[styles.cardFrame, { padding: 12 }]}> 
          <Text style={styles.formLabel}>Quick Tracker (Squat & Bench)</Text>
          {(['squat', 'bench'] as const).map(lift => (
            <View key={lift} style={{ marginBottom: 10 }}>
              <Text style={{ color: '#E9EEFF', fontWeight: '700', marginBottom: 4 }}>
                {lift === 'squat' ? 'Squat' : 'Bench Press'}
              </Text>
              {localWorkoutSets[lift].map((s, idx) => (
                <View key={idx} style={{ flexDirection: 'row', gap: 8, marginBottom: 4 }}>
                  <TextInput
                    style={[styles.input, styles.smallInput]}
                    keyboardType="numeric"
                    value={s.reps}
                    onChangeText={v => updateSet(lift, idx, 'reps', v)}
                    placeholder="Reps"
                  />
                  <TextInput
                    style={[styles.input, styles.smallInput]}
                    keyboardType="numeric"
                    value={s.weight}
                    onChangeText={v => updateSet(lift, idx, 'weight', v)}
                    placeholder="Weight"
                  />
                </View>
              ))}
              <View style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
                <Button title="Add set" onPress={() => addSet(lift)} />
                <Button title="Remove last" onPress={() => removeLastSet(lift)} />
              </View>
            </View>
          ))}
          <Button title="Finish & Show Card" onPress={finishAndShowCard} />
        </View>
      )}

      {viewMode === 'loading' && (
        <View style={[styles.cardFrame, { padding: 20, alignItems: 'center' }]}>
          <ActivityIndicator size="large" color="#fff" />
          <Text style={{ color: '#A5B4D6', marginTop: 8 }}>Crunching your sets, volume, and RPE...</Text>
          <View style={{ marginTop: 12 }}>
            <Button title="Go to Overview" onPress={() => setViewMode('overview')} />
          </View>
        </View>
      )}

      {viewMode === 'workout' && (
        <View style={styles.cardFrame}>
          <ShareCardContent data={workout} session={exportedSession} history={sessionHistory} />
        </View>
      )}

      {viewMode === 'workout' && (
        <View style={[styles.cardFrame, styles.vpulzFrame]}>
          <VpulzShareCard data={vpulzData} />
        </View>
      )}

      {viewMode === 'overview' && (
        <>
          <Text style={[styles.formLabel, { marginTop: 12 }]}>Generated Deck (Hevy-style live cards)</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingVertical: 8 }}>
            <View style={styles.generatedCard}><Card1Dinosaur weight={state.topLiftWeight || 0} /></View>
            <View style={styles.generatedCard}><Card2Heatmap distribution={normalizedDistribution} /></View>
            <View style={styles.generatedCard}><Card3Radar metrics={radarMetrics} /></View>
            <View style={styles.generatedCard}><Card4Gauge value={gaugeValue} /></View>
            <View style={styles.generatedCard}><Card5Bars data={barData} /></View>
            <View style={styles.generatedCard}><Card6Summary metrics={summaryMetrics} /></View>
          </ScrollView>

          <Text style={[styles.formLabel, { marginTop: 12 }]}>Server-rendered PNGs (optional)</Text>
          <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} style={{ maxHeight: 620 }}>
            {cardSources.map((src, idx) => (
              <Image
                key={idx}
                source={src}
                style={{ width: 360, height: 600, resizeMode: 'contain', marginRight: 12 }}
                defaultSource={typeof src === 'number' ? src : undefined}
              />
            ))}
          </ScrollView>

          <View style={{ width: '100%', paddingHorizontal: 8, marginTop: 8 }}>
            <Text style={styles.formLabel}>Remote session server (HTTP)</Text>
            <Text style={styles.formLabel}>User ID</Text>
            <TextInput style={styles.input} value={userId} onChangeText={setUserId} placeholder="user-123" />
            <Text style={styles.formLabel}>API Key</Text>
            <TextInput style={styles.input} value={apiKey} onChangeText={setApiKey} placeholder="dev-key" secureTextEntry />
            <TextInput style={styles.input} value={serverUrl} onChangeText={setServerUrl} placeholder="http://<your-pc-ip>:8000" />
            <View style={{ flexDirection: 'row', marginTop: 8, marginBottom: 8 }}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Button title="Fetch session" onPress={fetchSession} />
              </View>
              <View style={{ width: 120 }}>
                <Button title="Clear" onPress={() => { setExportedSession(null); setSessionError(null); }} />
              </View>
            </View>

            <View style={{ flexDirection: 'row', marginBottom: 8, gap: 8 }}>
              <View style={{ flex: 1 }}>
                <Button title="Sync history" onPress={async () => {
                  try {
                    await syncHistoryToServer();
                    setSessionError(null);
                  } catch (e: any) {
                    setSessionError(e.message || String(e));
                  }
                }} />
              </View>
              <View style={{ width: 150 }}>
                <Button title="Load sessions" onPress={async () => {
                  try {
                    const resp = await fetch(serverUrl.replace(/\/$/, '') + '/sessions?userId=' + encodeURIComponent(userId), {
                      headers: { 'x-api-key': apiKey },
                    });
                    if (!resp.ok) throw new Error(`${resp.status}`);
                    const list = await resp.json();
                    if (Array.isArray(list)) {
                      setSessionHistory(list);
                      SessionStore.saveHistory(list).catch(() => {});
                    }
                    setSessionError(null);
                  } catch (e: any) {
                    setSessionError(e.message || String(e));
                  }
                }} />
              </View>
            </View>

            {loadingSession && <ActivityIndicator size="small" color="#fff" />}
            {sessionError ? <Text style={{ color: '#FF8888', marginTop: 8 }}>{sessionError}</Text> : null}

            {exportedSession && (
              <View style={{ marginTop: 8 }}>
                <Text style={styles.formLabel}>Last Session</Text>
                {(exportedSession.workout || []).map((ex: any, idx: number) => (
                  <View key={idx} style={{ marginBottom: 6 }}>
                    <Text style={{ color: '#E9EEFF', fontWeight: '700' }}>{ex.name}</Text>
                    <Text style={{ color: '#A5B4D6', fontFamily: 'monospace' }}>{
                      (ex.sets || []).map((s: any) => `${s.reps}@${s.weight}`).join(', ')
                    }</Text>
                  </View>
                ))}
                <View style={{ marginTop: 8, flexDirection: 'row', gap: 8 }}>
                  <View style={{ flex: 1, marginRight: 8 }}>
                    <Button title="Save session" onPress={() => saveSessionToHistory(exportedSession)} />
                  </View>
                  <View style={{ width: 140 }}>
                    <Button title="Sync to server" onPress={async () => {
                      try {
                        await syncSessionToServer(exportedSession);
                        setSessionError(null);
                      } catch (e: any) {
                        setSessionError(e.message || String(e));
                      }
                    }} />
                  </View>
                </View>
              </View>
            )}
          </View>
          <View style={{ marginTop: 12 }}>
            <Button title="Back to workout" onPress={resetAll} />
          </View>
        </>
      )}

      {viewMode === 'workout' && (
        <View style={styles.formSection}>
          <Text style={styles.formLabel}>Total Volume (kg)</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={volumeValue}
            onChangeText={v => handleNumberChange('totalVolume', v)}
          />

          <Text style={styles.formLabel}>Duration (minutes)</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={durationMinutes}
            onChangeText={setDurationMinutes}
          />

          <Text style={styles.formLabel}>RPE (1-10)</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={rpe}
            onChangeText={setRpe}
          />

          <Text style={styles.formLabel}>Top Lift Weight (kg)</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={topLiftValue}
            onChangeText={v => handleNumberChange('topLiftWeight', v)}
          />

          <Text style={[styles.formLabel, { marginTop: 12 }]}>Muscle Groups (intensity weights)</Text>
          {state.muscleGroups.map((g, i) => (
            <View key={g.name + i} style={styles.row}>
              <Text style={styles.groupName}>{g.name}</Text>
              <TextInput
                style={[styles.input, styles.smallInput]}
                keyboardType="numeric"
                value={g.intensity.toString()}
                onChangeText={v => handleIntensityChange(i, v)}
              />
            </View>
          ))}

          <View style={styles.buttons}>
            <Button title="Reset defaults" onPress={() => setState(DEFAULT_WORKOUT_STATE)} />
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, alignItems: 'center', padding: 16, backgroundColor: '#020617' },
  title: { color: '#E9EEFF', fontSize: 20, fontWeight: '800', marginTop: 8 },
  subtitle: { color: '#A5B4D6', marginTop: 4, marginBottom: 12, textAlign: 'center' },
  tabRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  tab: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 12, borderWidth: 1, borderColor: '#1E293B', backgroundColor: '#0B1224' },
  tabActive: { borderColor: '#6AF3FF', backgroundColor: '#0f172a' },
  tabText: { color: '#A5B4D6', fontWeight: '700' },
  tabTextActive: { color: '#6AF3FF' },
  quickNavRow: { flexDirection: 'row', gap: 8, marginTop: 8, justifyContent: 'space-between' },
  cardFrame: { borderWidth: 1, borderColor: '#1E293B', borderRadius: 12, overflow: 'hidden', marginBottom: 12 },
  vpulzFrame: { backgroundColor: '#000', padding: 0 },
  generatedCard: { width: 360, height: 600 },
  formSection: { width: '100%', marginTop: 8, paddingHorizontal: 8 },
  formLabel: { color: '#E9EEFF', marginTop: 6, marginBottom: 4, fontWeight: '700' },
  input: { backgroundColor: '#0B1224', color: '#E9EEFF', padding: 10, borderRadius: 8, borderColor: '#1E293B', borderWidth: 1 },
  smallInput: { width: 100, textAlign: 'right' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 4 },
  groupName: { color: '#A5B4D6', fontSize: 14 },
  buttons: { marginTop: 12 },
});
