import React, { forwardRef, useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, Image, ImageSourcePropType } from 'react-native';

const { width } = Dimensions.get('window');
const CARD_SIZE = Math.round(width * 0.9);

interface CardProps {
  data: Record<string, any>;
  onReadyChange?: (ready: boolean) => void;
}

const COMPARISON_IMAGES: Record<string, ImageSourcePropType> = {
  elephant: require('../../assets/vpulz_share_card.png'),
  rhino: require('../../assets/vpulz_share_card.png'),
  car: require('../../assets/vpulz_share_card.png'),
  piano: require('../../assets/vpulz_share_card.png'),
  motorcycle: require('../../assets/vpulz_share_card.png'),
  gorilla: require('../../assets/vpulz_share_card.png'),
  barbell: require('../../assets/vpulz_share_card.png'),
};

const Card1PowerVolume = forwardRef<View, CardProps>(({ data, onReadyChange }, ref) => {
  const totalVolume = Number(data.TOTAL_VOLUME) || 0;
  const comparisonObject = data.FUN_COMPARISON || 'an object';
  const comparisonKey = String(data.COMPARISON_ILLUSTRATION || 'barbell').toLowerCase();
  const [imageReady, setImageReady] = useState(false);

  // 🔧 DEBUG: Log when this card renders
  console.log('[Card1PowerVolume] Rendered with volume:', totalVolume);

  const comparisonImage = useMemo(
    () => COMPARISON_IMAGES[comparisonKey] || COMPARISON_IMAGES.barbell,
    [comparisonKey]
  );

  useEffect(() => {
    setImageReady(false);
  }, [comparisonKey, totalVolume]);

  useEffect(() => {
    onReadyChange?.(imageReady);
  }, [imageReady, onReadyChange]);

  return (
    <View ref={ref} style={styles.card} collapsable={false}>
      <Text style={styles.label}>TOTAL VOLUME</Text>
      <Text style={styles.value}>{totalVolume.toLocaleString()} kg</Text>
      <Text style={styles.caption}>That's like lifting {comparisonObject}</Text>

      <View style={styles.imageRow}>
        <View style={styles.spacer} />
        <Image
          source={comparisonImage}
          style={styles.image}
          resizeMode="contain"
          onLoadEnd={() => setImageReady(true)}
          onError={() => setImageReady(true)}
        />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    alignSelf: 'center',
    backgroundColor: '#111418',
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
  value: {
    fontSize: 52,
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: -1,
  },
  caption: {
    fontSize: 16,
    color: '#D6D8DD',
    fontWeight: '600',
  },
  imageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  spacer: {
    flex: 1,
  },
  image: {
    width: CARD_SIZE * 0.35,
    height: CARD_SIZE * 0.35,
    shadowColor: '#000000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 1,
  },
});

export default Card1PowerVolume;
