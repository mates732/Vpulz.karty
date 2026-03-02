import React, { useEffect, useMemo, useRef, useState } from 'react';

// ❌ LEGACY SYSTEM (Commented out - Old random 6-card system)
// import PostWorkoutCardRenderer from './components/PostWorkoutCards/PostWorkoutCardRenderer';
// import { mapSessionToCardData } from './components/PostWorkoutCards/cardDataMapper';

// ✅ NEW MODULAR CARD SYSTEM (components/postWorkout)
import { PostWorkoutCard } from './components/postWorkout';
import type { PostWorkoutData } from './components/postWorkout';
import { mapSessionToPostWorkoutCards } from './components/PostWorkoutCards/newCardDataMapper';

import ExerciseBlock, { ExerciseInput as ExInput, SetInput as SInput } from './components/ExerciseBlock';
import { Dimensions, FlatList, Platform } from 'react-native';
import {
	ActivityIndicator,
	Alert,
	Pressable,
	ScrollView,
	Share,
	StyleSheet,
	Text,
	TextInput,
	View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Feather } from '@expo/vector-icons';
import Constants from 'expo-constants';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import * as MediaLibrary from 'expo-media-library';
import * as Sharing from 'expo-sharing';
import { captureRef } from 'react-native-view-shot';

type Stage = 'track' | 'loading' | 'summary';

type SetInput = { reps: string; weight: string; notes: string };
type ExerciseInput = { name: string; sets: [SetInput, SetInput] };

type ProcessedExercise = {
	name: string;
	sets: Array<{ reps: number; weight: number; volume: number; notes: string }>;
	stats: {
		avgReps: number;
		avgWeight: number;
		volume: number;
		maxWeight: number;
	};
	pr: { previous: number; current: number; improved: boolean };
};

type SessionResult = {
	dateLabel: string;
	durationSec: number;
	totalVolume: number;
	totalWeight: number;
	totalSets: number;
	avgWeight: number;
	intensity: number;
	prevVolume: number;
	exercises: ProcessedExercise[];
};

const COLORS = {
	base: '#0B0F19',
	card: '#131A2C',
	overlay: '#0F172A',
	border: '#22304D',
	accent: '#00D1FF',
	accentAlt: '#7CFF6B',
	text: '#E5ECF5',
	muted: '#8BA2C2',
	danger: '#FF6B6B',
};

const EXERCISES: ExInput[] = [
	{ name: 'Squat', sets: [{ reps: '8', weight: '60', notes: '' }, { reps: '8', weight: '60', notes: '' }] },
	{ name: 'Bench Press', sets: [{ reps: '8', weight: '50', notes: '' }, { reps: '8', weight: '50', notes: '' }] },
];

type FeatherIconName = React.ComponentProps<typeof Feather>['name'];
const icon = (name: FeatherIconName, size = 16, color = COLORS.accent) => (
	<Feather name={name} size={size} color={color} />
);

export default function App() {
	const [stage, setStage] = useState<Stage>('track');
	const [exercises, setExercises] = useState<ExInput[]>(EXERCISES);
	const [expanded, setExpanded] = useState<number[]>([]);
	const [elapsedSec, setElapsedSec] = useState(0);
	const [timerRunning, setTimerRunning] = useState(true);
	const startRef = useRef<number>(Date.now());
	const [session, setSession] = useState<SessionResult | null>(null);
	const [shareSheetOpen, setShareSheetOpen] = useState(false);
	const [exporting, setExporting] = useState(false);
	const [cardReady, setCardReady] = useState(true);
	const cardRefs = useRef<Array<View | null>>([]);
	const cardListRef = useRef<FlatList<PostWorkoutData> | null>(null); // ✅ Updated for new system
	const isExpoGo = Constants.appOwnership === 'expo';
	const isExpoGoAndroid = isExpoGo && Platform.OS === 'android';

	// ✅ NEW: Convert session to array of modular PostWorkoutData cards
	const cardData = useMemo(() => {
		if (!session) return [];
		console.log('[App] Generating NEW modular cards for session:', session.dateLabel);
		return mapSessionToPostWorkoutCards(session);
	}, [session]);

	useEffect(() => {
		const id = setInterval(() => {
			if (timerRunning) {
				setElapsedSec(Math.max(0, Math.floor((Date.now() - startRef.current) / 1000)));
			}
		}, 1000);
		return () => clearInterval(id);
	}, [timerRunning]);

	const dateLabel = useMemo(() => new Date().toLocaleDateString(undefined, {
		weekday: 'short',
		month: 'short',
		day: 'numeric',
		year: 'numeric',
	}), []);

	const formatClock = (totalSeconds: number) => {
		const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
		const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
		const secs = String(totalSeconds % 60).padStart(2, '0');
		return `${hrs}:${mins}:${secs}`;
	};

	const updateSet = (exIdx: number, setIdx: number, key: keyof SInput, value: string) => {
		setExercises(prev => prev.map((exercise, i) => {
			if (i !== exIdx) return exercise;
			const updatedSets = exercise.sets.map((s, si) => (si === setIdx ? { ...s, [key]: value } : s));
			return { ...exercise, sets: updatedSets };
		}));
	};

	const addSet = (exIdx: number) => {
		setExercises(prev => prev.map((exercise, i) => {
			if (i !== exIdx) return exercise;
			return { ...exercise, sets: [...exercise.sets, { reps: '', weight: '', notes: '' }] };
		}));
	};

	const deleteSet = (exIdx: number, setIdx: number) => {
		setExercises(prev => prev.map((exercise, i) => {
			if (i !== exIdx) return exercise;
			return { ...exercise, sets: exercise.sets.filter((_, si) => si !== setIdx) };
		}));
	};

	const toggleExpand = (idx: number) => {
		setExpanded(prev => prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]);
	};

	const processSession = async () => {
		setTimerRunning(false);
		setStage('loading');
		await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

		const durationSec = Math.max(elapsedSec, 1);
		const processed: ProcessedExercise[] = [];

		for (const exercise of exercises) {
			const parsedSets = exercise.sets.map(set => {
				const reps = Number(set.reps) || 0;
				const weight = Number(set.weight) || 0;
				return { reps, weight, volume: reps * weight, notes: set.notes };
			});

			const totalVolume = parsedSets.reduce((a, b) => a + b.volume, 0);
			const totalWeight = parsedSets.reduce((a, b) => a + b.weight, 0);
			const totalSets = parsedSets.length || 1;
			const avgReps = parsedSets.reduce((a, b) => a + b.reps, 0) / totalSets;
			const avgWeight = totalWeight / totalSets;
			const maxWeight = Math.max(...parsedSets.map(s => s.weight), 0);

			const pr = await resolvePR(exercise.name, maxWeight);

			processed.push({
				name: exercise.name,
				sets: parsedSets,
				stats: { avgReps, avgWeight, volume: totalVolume, maxWeight },
				pr,
			});
		}

		const totalVolume = processed.reduce((a, b) => a + b.stats.volume, 0);
		const totalWeight = processed.reduce((a, b) => a + b.stats.avgWeight * b.sets.length, 0);
		const totalSets = processed.reduce((a, b) => a + b.sets.length, 0) || 1;
		const avgWeight = totalWeight / totalSets;
		const intensity = totalVolume / Math.max(durationSec / 60, 1);

		const prevVolumeRaw = await AsyncStorage.getItem('lastVolume');
		const prevVolume = Number(prevVolumeRaw) || 0;
		await AsyncStorage.setItem('lastVolume', String(totalVolume));

		const result: SessionResult = {
			dateLabel,
			durationSec,
			totalVolume,
			totalWeight,
			totalSets,
			avgWeight,
			intensity,
			prevVolume,
			exercises: processed,
		};

		setSession(result);
		setTimeout(() => setStage('summary'), 800);
	};

	const resolvePR = async (name: string, candidate: number) => {
		const key = `pr:${name.toLowerCase()}`;
		const stored = await AsyncStorage.getItem(key);
		const previous = Number(stored) || 0;
		const improved = candidate > previous;
		if (improved) {
			await AsyncStorage.setItem(key, String(candidate));
		}
		return { previous, current: improved ? candidate : previous || candidate, improved };
	};

	const loadDemoData = () => {
		// Create a demo session with realistic data
		const demoSession: SessionResult = {
			dateLabel: new Date().toLocaleDateString(undefined, {
				weekday: 'short',
				month: 'short',
				day: 'numeric',
				year: 'numeric',
			}),
			durationSec: 3600, // 60 minutes
			totalVolume: 12500,
			totalWeight: 2100,
			totalSets: 24,
			avgWeight: 87.5,
			intensity: 208.33,
			prevVolume: 11000,
			exercises: [
				{
					name: 'Barbell Bench Press',
					sets: [
						{ reps: 10, weight: 100, volume: 1000, notes: '' },
						{ reps: 8, weight: 110, volume: 880, notes: '' },
						{ reps: 6, weight: 120, volume: 720, notes: 'PR!' },
					],
					stats: { avgReps: 8, avgWeight: 110, volume: 2600, maxWeight: 120 },
					pr: { previous: 115, current: 120, improved: true },
				},
				{
					name: 'Incline Dumbbell Press',
					sets: [
						{ reps: 12, weight: 40, volume: 480, notes: '' },
						{ reps: 10, weight: 45, volume: 450, notes: '' },
						{ reps: 8, weight: 50, volume: 400, notes: '' },
					],
					stats: { avgReps: 10, avgWeight: 45, volume: 1330, maxWeight: 50 },
					pr: { previous: 50, current: 50, improved: false },
				},
				{
					name: 'Cable Flyes',
					sets: [
						{ reps: 15, weight: 30, volume: 450, notes: '' },
						{ reps: 15, weight: 30, volume: 450, notes: '' },
						{ reps: 12, weight: 35, volume: 420, notes: '' },
					],
					stats: { avgReps: 14, avgWeight: 31.67, volume: 1320, maxWeight: 35 },
					pr: { previous: 35, current: 35, improved: false },
				},
			],
		};
		
		setSession(demoSession);
		setStage('summary');
	};

	const cards = useMemo(() => buildCards(session), [session]);

	const showExpoGoMediaWarning = () => {
		Alert.alert(
			'Use a dev build to save',
			'Android now restricts shared storage for Expo Go. Build a development client or APK to enable "Save to Gallery".',
			[{ text: 'OK' }],
		);
	};

	const handleShare = async (mode: 'share' | 'copy' | 'save') => {
		// Prevent double-tap during capture
		if (exporting) return;
		if (!cardReady) {
			Alert.alert('Hold on', 'Card image is still loading. Please try again in a moment.');
			return;
		}
		setExporting(true);
		try {
			if (mode === 'save' && isExpoGoAndroid) {
				showExpoGoMediaWarning();
				setExporting(false);
				return;
			}

			// Wait for layout settlement before capture
			await new Promise(res => setTimeout(res, 300));

			const ref = cardRefs.current[cardIndex];
			if (!ref) {
				const errorMsg = `Card ref not found at index ${cardIndex}. Available refs: ${cardRefs.current.length}`;
				console.error('[Export Error]', errorMsg);
				throw new Error(errorMsg);
			}

			console.log(`[Export] Capturing card ${cardIndex} of ${cardItems.length}`);

			// High-res export (1080x1080)
			const uri = await captureRef(ref, {
				format: 'png',
				quality: 1,
				result: 'tmpfile',
				width: 1080,
				height: 1080,
			});

			if (!uri) throw new Error('Capture returned empty URI');

			console.log('[Export] Capture successful, uri:', uri);

			// Share mode
			if (mode === 'share') {
				if (await Sharing.isAvailableAsync()) {
					await Sharing.shareAsync(uri, { dialogTitle: 'Share Vpulz workout card' });
				} else {
					await Share.share({ url: uri });
				}
				Alert.alert('Success', 'Card shared!');
				return;
			}

			// Copy mode
			if (mode === 'copy') {
				const base64 = await captureRef(ref, {
					format: 'png',
					quality: 0.95,
					result: 'base64',
					width: 1080,
					height: 1080,
				});
				await Clipboard.setImageAsync(`data:image/png;base64,${base64}`);
				Alert.alert('Success', 'Card copied to clipboard!');
				return;
			}

			// Save mode
			if (mode === 'save') {
				const perm = await MediaLibrary.requestPermissionsAsync();
				if (!perm.granted) {
					Alert.alert('Permission Denied', 'Gallery access required to save.');
					return;
				}
				await MediaLibrary.saveToLibraryAsync(uri);
				Alert.alert('Success', 'Card saved to gallery!');
				return;
			}
		} catch (e) {
			const err = e as any;
			console.error('[Export Error]', err);
			Alert.alert(
				'Export Failed',
				err?.message || 'Could not export card. Try again.',
				[{ text: 'OK' }]
			);
		} finally {
			// **CRITICAL: Re-enable buttons only after all async operations complete**
			setExporting(false);
			setShareSheetOpen(false);
		}
	};

	const renderTrack = () => (
		<View style={styles.screen}>
			<Header dateLabel={dateLabel} timer={formatClock(elapsedSec)} />
			<ScrollView contentContainerStyle={{ paddingBottom: 24 }} keyboardShouldPersistTaps="handled">
				{exercises.map((exercise, exIdx) => {
					const totalVolume = exercise.sets.reduce((sum, s) => sum + (Number(s.reps) * Number(s.weight) || 0), 0);
					return (
						<ExerciseBlock
							key={exercise.name}
							exercise={exercise}
							index={exIdx}
							expanded={expanded.includes(exIdx)}
							onToggle={toggleExpand}
							onSetChange={updateSet}
							onAddSet={addSet}
							onDeleteSet={deleteSet}
							totalVolume={totalVolume}
						/>
					);
				})}
			</ScrollView>
			<Pressable style={[styles.primaryButton, { backgroundColor: '#4A90E2', marginBottom: 8 }]} onPress={loadDemoData}>
				<Text style={styles.primaryButtonText}>🎯 Load Demo Data</Text>
			</Pressable>
			<Pressable style={styles.primaryButton} onPress={processSession}>
				<Text style={styles.primaryButtonText}>Complete Workout</Text>
			</Pressable>
		</View>
	);

	const renderLoading = () => (
		<View style={[styles.screen, { justifyContent: 'center', alignItems: 'center' }]}> 
			<View style={styles.pulseBg} />
			<ActivityIndicator size="large" color={COLORS.accent} />
			<Text style={[styles.heading, { marginTop: 16 }]}>Generating your post-workout insights...</Text>
			<Text style={styles.mutedText}>Crunching volume, PRs, and session intensity</Text>
		</View>
	);


	const [cardIndex, setCardIndex] = useState(0);
	
	// ✅ NEW: Use actual card data array instead of hardcoded indices
	const cardItems = cardData; // Array of PostWorkoutData objects
	
	const screenWidth = Dimensions.get('window').width;
	const cardSize = Math.round(screenWidth * 0.9);
	const cardSpacing = 16;
	const snapInterval = cardSize + cardSpacing;

	useEffect(() => {
		// Reinitialize refs array when card items change
		cardRefs.current = new Array(cardItems.length).fill(null);
		setCardReady(false);
		// Allow time for card to render before enabling export
		const timer = setTimeout(() => setCardReady(true), 500);
		return () => clearTimeout(timer);
	}, [cardIndex, session, cardItems.length]);
	
	const renderSummary = () => (
		<ScrollView style={styles.screen} contentContainerStyle={{ paddingBottom: 24, alignItems: 'center' }}>
			<View style={styles.summaryHeader}>
				<View>
					<Text style={styles.heading}>Post-Workout Summary</Text>
					<Text style={styles.mutedText}>Choose a card to share or save</Text>
				</View>
				<Pressable style={styles.secondaryButton} onPress={() => setStage('track')}>
					<Text style={styles.secondaryText}>New workout</Text>
				</Pressable>
			</View>
			{session && (
				<>
					{/* Swipeable Cards - NEW MODULAR SYSTEM */}
					<View style={{ height: cardSize + 16, marginVertical: 12 }}>
					<FlatList
						ref={cardListRef}
						data={cardItems}
						horizontal
						showsHorizontalScrollIndicator={false}
						snapToInterval={snapInterval}
						decelerationRate="fast"
						snapToAlignment="start"
						initialNumToRender={cardItems.length}
						maxToRenderPerBatch={cardItems.length}
					windowSize={Math.max(1, cardItems.length)}
						removeClippedSubviews={false}
						keyExtractor={(item, index) => `${item.type}-${index}`}
						contentContainerStyle={{
							paddingHorizontal: (screenWidth - cardSize) / 2,
							paddingVertical: 8,
						}}
						renderItem={({ item, index }) => (
							<View 
								style={{ 
								width: cardSize, 
								height: cardSize,
								marginRight: index === cardItems.length - 1 ? 0 : cardSpacing,
								backgroundColor: '#0F1115',
								borderRadius: 28,
								shadowColor: '#000',
								shadowOffset: { width: 0, height: 8 },
								shadowOpacity: 0.3,
								shadowRadius: 16,
								elevation: 10,
							}}
								ref={(node) => { cardRefs.current[index] = node; }}
							>
							{/* ✅ NEW MODULAR CARD SYSTEM */}
							<PostWorkoutCard data={item} />
							</View>
						)}
						onMomentumScrollEnd={(event) => {
							const nextIndex = Math.round(event.nativeEvent.contentOffset.x / snapInterval);
							if (nextIndex !== cardIndex) {
								setCardReady(false);
								setCardIndex(nextIndex);
							}
						}}
					/>
					</View>
				</>
			)}

			{/* Export/Share Button */}
			<Pressable
				style={[styles.primaryButton, (exporting || !cardReady) && styles.primaryButtonDisabled]}
				onPress={() => setShareSheetOpen(true)}
				disabled={exporting || !cardReady}
			>
				<Text style={styles.primaryButtonText}>
					{exporting ? 'Exporting...' : 'Export & Share'}
				</Text>
			</Pressable>

			{/* Share Sheet Modal */}
			{shareSheetOpen && (
				<View style={styles.shareSheet}>
					<Text style={styles.shareTitle}>Share Your Card</Text>
					<View style={styles.shareActions}>
						<Pressable
							style={[
								styles.shareButton,
								exporting && styles.shareButtonDisabled,
							]}
							onPress={() => handleShare('share')}
							disabled={exporting}
						>
							<Text style={styles.shareButtonText}>📱 Share to Social</Text>
						</Pressable>
						<Pressable
							style={[
								styles.shareButton,
								exporting && styles.shareButtonDisabled,
							]}
							onPress={() => handleShare('copy')}
							disabled={exporting}
						>
							<Text style={styles.shareButtonText}>📋 Copy to Clipboard</Text>
						</Pressable>
						<Pressable
							style={[
								styles.shareButton,
								(isExpoGoAndroid || exporting) && styles.shareButtonDisabled,
							]}
							onPress={() =>
								isExpoGoAndroid ? showExpoGoMediaWarning() : handleShare('save')
							}
							disabled={isExpoGoAndroid || exporting}
						>
							<Text style={styles.shareButtonText}>💾 Save to Gallery</Text>
						</Pressable>
						<Pressable
							style={styles.shareButtonCancel}
							onPress={() => setShareSheetOpen(false)}
							disabled={exporting}
						>
							<Text style={styles.shareButtonCancelText}>Close</Text>
						</Pressable>
					</View>
				</View>
			)}
		</ScrollView>
	);

	if (stage === 'loading') return renderLoading();
	if (stage === 'summary' && session) return renderSummary();
	return renderTrack();
}

const Header = ({ dateLabel, timer }: { dateLabel: string; timer: string }) => (
	<View style={styles.header}>
		<View>
			<Text style={styles.title}>Workout Tracker</Text>
			<Text style={styles.mutedText}>{dateLabel}</Text>
		</View>
		<View style={styles.timerChip}>
			{icon('clock', 18)}
			<Text style={styles.timerText}>{timer}</Text>
		</View>
	</View>
);

const buildCards = (session: SessionResult | null) => {
	if (!session) return [] as Array<{ title: string; content: React.ReactNode }>;
	const squat = session.exercises.find(e => e.name.toLowerCase().includes('squat'));
	const bench = session.exercises.find(e => e.name.toLowerCase().includes('bench'));

	const volumeDelta = session.prevVolume ? ((session.totalVolume - session.prevVolume) / Math.max(session.prevVolume, 1)) * 100 : 0;

	return [
		{
			title: 'Session Overview',
			content: (
				<View style={{ gap: 6 }}>
					<Row label="Workout Duration" value={formatReadable(session.durationSec)} icon={icon('clock')} />
					<Row label="Sets Completed" value={`${session.totalSets}`} icon={icon('activity')} />
					<Row label="Date" value={session.dateLabel} icon={icon('star')} />
				</View>
			),
		},
		{
			title: 'Total Volume',
			content: (
				<View style={{ gap: 10 }}>
					<Text style={styles.bigNumber}>{Math.round(session.totalVolume)} kg</Text>
					<View style={styles.progressBar}>
						<View style={[styles.progressFill, { width: `${Math.min(100, Math.abs(volumeDelta) + 10)}%` }]} />
					</View>
					<Text style={styles.mutedText}>vs last session {volumeDelta >= 0 ? '+' : ''}{volumeDelta.toFixed(1)}%</Text>
				</View>
			),
		},
		{
			title: 'Squat Performance',
			content: (
				<PerformanceCard exercise={squat} fallback="No squat data" />
			),
		},
		{
			title: 'Bench Performance',
			content: (
				<PerformanceCard exercise={bench} fallback="No bench data" />
			),
		},
		{
			title: 'Personal Records',
			content: (
				<View style={{ gap: 8 }}>
					{session.exercises.map(ex => (
						<View key={ex.name} style={styles.prRow}>
							{icon('award', 16, ex.pr.improved ? COLORS.accentAlt : COLORS.accent)}
							<Text style={styles.rowLabel}>{ex.name}</Text>
							<Text style={[styles.rowValue, { color: ex.pr.improved ? COLORS.accentAlt : COLORS.text }]}>
								{ex.pr.current} kg {ex.pr.improved ? 'NEW' : ''}
							</Text>
							{ex.pr.previous > 0 && !ex.pr.improved && (
								<Text style={styles.mutedText}>Best: {ex.pr.previous} kg</Text>
							)}
						</View>
					))}
				</View>
			),
		},
		{
			title: 'Overall Metrics',
			content: (
				<View style={{ gap: 10 }}>
					<Row label="Avg Weight / set" value={`${session.avgWeight.toFixed(1)} kg`} icon={icon('bar-chart-2')} />
					<Row label="Intensity" value={`${session.intensity.toFixed(1)} kg/min`} icon={icon('trending-up')} />
					<Row label="Total Volume" value={`${Math.round(session.totalVolume)} kg`} icon={icon('activity')} />
				</View>
			),
		},
	];
};

const PerformanceCard = ({ exercise, fallback }: { exercise: ProcessedExercise | undefined; fallback: string }) => {
	if (!exercise) return <Text style={styles.mutedText}>{fallback}</Text>;
	return (
		<View style={{ gap: 6 }}>
			<Row label="Avg Reps" value={exercise.stats.avgReps.toFixed(1)} />
			<Row label="Avg Weight" value={`${exercise.stats.avgWeight.toFixed(1)} kg`} />
			<Row label="Volume" value={`${Math.round(exercise.stats.volume)} kg`} />
			<Text style={[styles.mutedText, { color: exercise.pr.improved ? COLORS.accentAlt : COLORS.muted }]}>
				{exercise.pr.improved ? 'New PR achieved' : `Best: ${exercise.pr.current} kg`}
			</Text>
		</View>
	);
};

const Row = ({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) => (
	<View style={styles.row}>
		<View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
			{icon}
			<Text style={styles.rowLabel}>{label}</Text>
		</View>
		<Text style={styles.rowValue}>{value}</Text>
	</View>
);

const formatReadable = (seconds: number) => {
	const mins = Math.floor(seconds / 60);
	const secs = seconds % 60;
	if (seconds >= 3600) {
		const hrs = Math.floor(seconds / 3600);
		const remMins = Math.floor((seconds % 3600) / 60);
		return `${hrs}h ${remMins}m`;
	}
	return `${mins}m ${secs}s`;
};

const styles = StyleSheet.create({
	switchBtn: { backgroundColor: '#22304D', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, marginHorizontal: 2 },
	switchBtnActive: { backgroundColor: COLORS.accent },
	switchBtnDisabled: { opacity: 0.5 },
	switchBtnText: { color: COLORS.text, fontWeight: '700', fontSize: 15 },
	switchBtnTextActive: { color: '#021017', fontWeight: '900', fontSize: 15 },
	cardSwitcherContainer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 12, gap: 6 },
	cardTitleText: { color: COLORS.muted, marginBottom: 14, textAlign: 'center', fontWeight: '600', fontSize: 14 },
	screen: { flex: 1, backgroundColor: COLORS.base, paddingHorizontal: 16, paddingTop: 14 },
	title: { color: COLORS.text, fontSize: 24, fontWeight: '800' },
	heading: { color: COLORS.text, fontSize: 20, fontWeight: '800' },
	mutedText: { color: COLORS.muted, marginTop: 4 },
	header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
	timerChip: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: COLORS.overlay, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border },
	timerText: { color: COLORS.text, fontWeight: '700', fontVariant: ['tabular-nums'] as any },
	exerciseCard: { backgroundColor: COLORS.overlay, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border, padding: 14, marginBottom: 12 },
	exerciseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
	exerciseTitle: { color: COLORS.text, fontSize: 18, fontWeight: '800' },
	exerciseTag: { backgroundColor: COLORS.card, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border },
	exerciseTagText: { color: COLORS.muted, fontWeight: '700' },
	setRow: { flexDirection: 'row', gap: 12, marginTop: 8 },
	setLabel: { color: COLORS.text, fontWeight: '800' },
	subtle: { color: COLORS.muted, fontSize: 12, marginBottom: 4 },
	input: { backgroundColor: COLORS.card, color: COLORS.text, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 10, borderWidth: 1, borderColor: COLORS.border, marginBottom: 8 },
	primaryButton: { backgroundColor: COLORS.accent, paddingVertical: 14, borderRadius: 14, alignItems: 'center', marginVertical: 10 },
	primaryButtonDisabled: { opacity: 0.5 },
	primaryButtonText: { color: '#021017', fontWeight: '900', fontSize: 16 },
	secondaryButton: { borderColor: COLORS.border, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 10, borderRadius: 12, backgroundColor: COLORS.card },
	secondaryText: { color: COLORS.text, fontWeight: '700' },
	summaryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
	cardGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
	cardShell: { width: '48%', aspectRatio: 1, backgroundColor: COLORS.overlay, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border, padding: 12 },
	cardTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
	cardTitle: { color: COLORS.text, fontWeight: '800', fontSize: 14 },
	bigNumber: { color: COLORS.text, fontSize: 28, fontWeight: '900' },
	progressBar: { height: 8, backgroundColor: COLORS.card, borderRadius: 12, overflow: 'hidden' },
	progressFill: { height: 8, backgroundColor: COLORS.accent, borderRadius: 12 },
	row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
	rowLabel: { color: COLORS.muted, fontWeight: '700' },
	rowValue: { color: COLORS.text, fontWeight: '800' },
	prRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
	shareSheet: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: COLORS.overlay, padding: 16, borderTopLeftRadius: 16, borderTopRightRadius: 16, borderWidth: 1, borderColor: COLORS.border, gap: 8 },
	shareTitle: { color: COLORS.text, fontWeight: '800', fontSize: 16 },
	shareActions: { gap: 8 },
	shareButton: { backgroundColor: COLORS.card, paddingVertical: 12, borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
	shareButtonDisabled: { opacity: 0.5 },
	shareButtonText: { color: COLORS.text, fontWeight: '800' },
	shareButtonCancel: { backgroundColor: COLORS.card, paddingVertical: 12, borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border, marginTop: 4 },
	shareButtonCancelText: { color: COLORS.muted, fontWeight: '700' },
	shareCancel: { paddingVertical: 10, alignItems: 'center' },
	pulseBg: { position: 'absolute', width: 260, height: 260, borderRadius: 130, backgroundColor: '#133152', opacity: 0.4 },
});
