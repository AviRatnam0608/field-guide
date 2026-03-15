import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Sighting } from '../../data/types';
import { userColors, userType, borderWidth } from '../../theme';

interface SightingCardProps {
  sighting: Sighting;
}

function confidenceArrows(level?: 'HIGH' | 'MED' | 'LOW') {
  switch (level) {
    case 'HIGH':
      return '↑↑↑ HIGH';
    case 'MED':
      return '↑↑ MED';
    case 'LOW':
      return '↑ LOW';
    default:
      return '—';
  }
}

export function SightingCard({ sighting }: SightingCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.imageCell}>
          <Image
            source={{ uri: sighting.imageUrl }}
            style={styles.image}
            contentFit="cover"
          />
        </View>
        <View style={styles.infoCol}>
          <View style={styles.nameCell}>
            <Text style={[userType.speciesName, styles.speciesName]}>
              {sighting.commonName}
            </Text>
            <Text style={[userType.label, styles.sciName]}>
              {sighting.scientificName}
            </Text>
          </View>
          <View style={styles.statsRow}>
            <View style={[styles.statCell, styles.statCellBorder]}>
              <Text style={[userType.label, styles.statLabel]}>BEHAVIOR</Text>
              <Text style={[userType.value, styles.statValue]}>
                {sighting.behavior || '—'}
              </Text>
            </View>
            <View style={styles.statCell}>
              <Text style={[userType.label, styles.statLabel]}>CONFIDENCE</Text>
              <Text
                style={[
                  userType.value,
                  styles.statValue,
                  { fontWeight: '900', letterSpacing: 2 },
                ]}
              >
                {confidenceArrows(sighting.confidence)}
              </Text>
            </View>
          </View>
        </View>
      </View>
      <View style={styles.bottomRow}>
        <Text style={[userType.label, styles.observer]}>
          LOGGED BY {sighting.observer}
        </Text>
        <View style={styles.bottomRight}>
          <Text style={[userType.value, styles.location]}>
            {sighting.location.neighborhood}
          </Text>
          <Text style={[userType.value, { fontWeight: '900' }]}>
            {sighting.timeAgo.toUpperCase()}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: borderWidth.thick,
    borderColor: userColors.ink,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: userColors.ink,
    gap: 1.5,
  },
  topRow: {
    flexDirection: 'row',
    gap: 1.5,
  },
  imageCell: {
    width: 100,
    minHeight: 110,
    backgroundColor: userColors.inkLight,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.9,
  },
  infoCol: {
    flex: 1,
    gap: 1.5,
  },
  nameCell: {
    backgroundColor: userColors.bg,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  speciesName: {
    color: userColors.ink,
  },
  sciName: {
    color: userColors.ink,
    textTransform: 'none',
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 1.5,
  },
  statCell: {
    flex: 1,
    backgroundColor: userColors.bg,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  statCellBorder: {},
  statLabel: {
    color: userColors.ink,
    marginBottom: 2,
  },
  statValue: {
    color: userColors.ink,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: userColors.bg,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  observer: {
    color: userColors.ink,
  },
  bottomRight: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  location: {
    color: userColors.ink,
  },
});
