import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import Svg, { Path, Circle } from 'react-native-svg';
import { Sighting } from '../../data/types';
import { cityColors, cityType } from '../../theme';
import { OvalImage } from './OvalImage';

interface HeroCardProps {
  sighting: Sighting;
}

export function HeroCard({ sighting }: HeroCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.heroTop}>
        <View style={styles.metaBar}>
          <View style={styles.metaLeft}>
            <Svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={cityColors.text} strokeWidth={2}>
              <Path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
              <Circle cx={12} cy={10} r={3} />
            </Svg>
            <Text style={cityType.meta}>spotted {sighting.timeAgo}</Text>
          </View>
        </View>
        <View style={styles.heroContent}>
          <Text style={[cityType.heroTitle, styles.heroTitle]}>{sighting.commonName}</Text>
          <Text style={cityType.subtitle}>{sighting.location.neighborhood}</Text>
        </View>
        {/* Oval image centered at bottom of green section */}
        <View style={styles.ovalRow}>
          <OvalImage uri={sighting.imageUrl} width={140} height={200} />
        </View>
      </View>
      <View style={styles.heroBottom}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=800&auto=format&fit=crop' }}
          style={styles.bgImage}
          contentFit="cover"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
    borderBottomColor: cityColors.text,
  },
  heroTop: {
    backgroundColor: cityColors.lime,
  },
  metaBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: cityColors.text,
    marginBottom: 24,
  },
  metaLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  heroContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  heroTitle: {
    marginBottom: 32,
    maxWidth: '90%',
    color: cityColors.text,
  },
  ovalRow: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  heroBottom: {
    height: 180,
  },
  bgImage: {
    width: '100%',
    height: '100%',
  },
});
