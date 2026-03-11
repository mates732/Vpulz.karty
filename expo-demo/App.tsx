import React, { useEffect, useMemo, useRef, useState } from 'react';

// PostWorkoutCarousel removed to show only the four custom cards
import SessionSummaryCardBlue, { type SessionSummaryData } from '../src/cardTemplateBlue';
import SessionSummaryCardGreen from '../src/cardTemplateGreen';
import SessionSummaryCardPurple from '../src/cardTemplatePurple';
import SessionSummaryCardBlack from '../src/cardTemplateBlack';
// Removed unused imports tied to the carousel path

import ExerciseBlock, { ExerciseInput as ExInput, SetInput as SInput } from './components/ExerciseBlock';
import { Platform } from 'react-native';
import {
	ActivityIndicator,
	Alert,
	Dimensions,
	FlatList,
	type NativeScrollEvent,
	type NativeSyntheticEvent,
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

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type CardComponent = React.ComponentType<{ data: SessionSummaryData }>;

const CARD_COMPONENTS: Array<{ key: string; Component: CardComponent }> = [
	{ key: 'blue', Component: SessionSummaryCardBlue },
	{ key: 'green', Component: SessionSummaryCardGreen },
	{ key: 'purple', Component: SessionSummaryCardPurple },
	{ key: 'black', Component: SessionSummaryCardBlack },
];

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
	const [cardReady] = useState(true);
	const [carouselIndex, setCarouselIndex] = useState(1);
	const carouselRef = useRef<FlatList<{ key: string; Component: CardComponent; loopKey: string }> | null>(null);
	const cardRefs = useRef<Array<View | null>>([]);
	const isExpoGo = Constants.appOwnership === 'expo';
	const isExpoGoAndroid = isExpoGo && Platform.OS === 'android';

	const sessionSummaryData = useMemo<SessionSummaryData | null>(() => {
		if (!session) return null;
		const topExercise = session.exercises.reduce<ProcessedExercise | undefined>((best, ex) =>
			ex.stats.maxWeight > (best?.stats.maxWeight ?? 0) ? ex : best,
			undefined,
		);
		const prHit = session.exercises.find((ex) => ex.pr.improved);
		return {
			durationMinutes: Math.max(1, Math.round(session.durationSec / 60)),
			totalVolume: Math.round(session.totalVolume),
			totalSets: session.totalSets,
			exercisesCount: session.exercises.length,
			topSetExercise: topExercise?.name ?? 'Top Set',
			topSetWeight: topExercise?.stats.maxWeight ?? 0,
			prExercise: prHit?.name,
			oldWeight: prHit?.pr.previous,
			newWeight: prHit?.pr.current,
		};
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

	const loopedCards = useMemo(() => {
		const baseCards = CARD_COMPONENTS;
		const first = baseCards[0];
		const last = baseCards[baseCards.length - 1];
		return [last, ...baseCards, first].map((card, idx) => ({
			...card,
			loopKey: `${card.key}-${idx}`,
		}));
	}, []);

	useEffect(() => {
		if (stage !== 'summary') return;
		setCarouselIndex(1);
		requestAnimationFrame(() => {
			carouselRef.current?.scrollToIndex({ index: 1, animated: false });
		});
	}, [stage, sessionSummaryData]);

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
				return;
			}

			// Wait for layout settlement before capture
			await new Promise(res => setTimeout(res, 300));

			const ref = cardRefs.current[carouselIndex];
			if (!ref) {
				const errorMsg = `Card ref not found at index ${carouselIndex}. Available refs: ${cardRefs.current.length}`;
				console.error('[Export Error]', errorMsg);
				throw new Error(errorMsg);
			}

			console.log('[Export] Capturing card from active carousel slide');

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


	const renderSummary = () => (
		console.log('POST WORKOUT SCREEN ACTIVE'),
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

			{sessionSummaryData && (
				<View style={styles.carouselWrap}>
					<FlatList
						ref={carouselRef}
						data={loopedCards}
						horizontal
						pagingEnabled
						decelerationRate="fast"
						showsHorizontalScrollIndicator={false}
						initialScrollIndex={1}
						keyExtractor={(item) => item.loopKey}
						getItemLayout={(_, index) => ({
							length: SCREEN_WIDTH,
							offset: SCREEN_WIDTH * index,
							index,
						})}
						onScrollToIndexFailed={() => {
							carouselRef.current?.scrollToOffset({ offset: SCREEN_WIDTH, animated: false });
						}}
						onMomentumScrollEnd={(event: NativeSyntheticEvent<NativeScrollEvent>) => {
							const nextIndex = Math.round(event.nativeEvent.contentOffset.x / SCREEN_WIDTH);
							const realCount = CARD_COMPONENTS.length;
							const maxLoopIndex = realCount + 1;

							if (nextIndex <= 0) {
								carouselRef.current?.scrollToIndex({ index: realCount, animated: false });
								setCarouselIndex(realCount);
								return;
							}

							if (nextIndex >= maxLoopIndex) {
								carouselRef.current?.scrollToIndex({ index: 1, animated: false });
								setCarouselIndex(1);
								return;
							}

							setCarouselIndex(nextIndex);
						}}
						renderItem={({ item, index }) => {
							const Card = item.Component;
							return (
								<View
									ref={(el) => {
										cardRefs.current[index] = el;
									}}
									collapsable={false}
									style={styles.carouselPage}
								>
									<Card data={sessionSummaryData} />
								</View>
							);
						}}
					/>
					<View style={styles.carouselDots}>
						{CARD_COMPONENTS.map((card, idx) => {
							const active = (carouselIndex - 1 + CARD_COMPONENTS.length) % CARD_COMPONENTS.length === idx;
							return <View key={card.key} style={[styles.dot, active && styles.dotActive]} />;
						})}
					</View>
				</View>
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
	carouselWrap: { width: SCREEN_WIDTH, marginHorizontal: -16, marginVertical: 16 },
	carouselPage: { width: SCREEN_WIDTH, alignItems: 'center' },
	carouselDots: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 12 },
	dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.border },
	dotActive: { width: 22, borderRadius: 6, backgroundColor: COLORS.accent },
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
