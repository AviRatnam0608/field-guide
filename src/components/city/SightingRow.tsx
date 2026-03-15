import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Sighting } from '../../data/types';
import { cityColors, cityType } from '../../theme';
import { OvalImage } from './OvalImage';

interface SightingRowProps {
  sighting: Sighting;
  highlighted?: boolean;
}

export function SightingRow({ sighting, highlighted }: SightingRowProps) {
  return (
    <TouchableOpacity
      style={[styles.container, highlighted && styles.highlighted]}
      activeOpacity={0.7}
    >
      <OvalImage uri={sighting.imageUrl} width={64} height={88} />
      <View style={styles.content}>
        <Text style={cityType.listTitle}>{sighting.commonName}</Text>
        <View style={styles.details}>
          <Text style={cityType.body}>
            {sighting.location.neighborhood} · {sighting.timeAgo}
          </Text>
          {sighting.note && (
            <Text style={[cityType.body, styles.note]}>{sighting.note}</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: cityColors.text,
    gap: 20,
    alignItems: 'center',
    backgroundColor: cityColors.bg,
  },
  highlighted: {
    backgroundColor: cityColors.blue,
  },
  content: {
    flex: 1,
    gap: 6,
  },
  details: {
    gap: 2,
  },
  note: {
    opacity: 0.8,
  },
});
