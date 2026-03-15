import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { userColors, userType } from '../../theme';

function BarcodeDecor() {
  const bars = [2, 4, 2, 5, 2, 4, 1, 3, 2, 5, 2, 4, 2, 3, 1, 4, 2];
  return (
    <View style={styles.barcode}>
      {bars.map((width, i) => (
        <View
          key={i}
          style={[
            styles.bar,
            {
              width,
              marginRight: i % 2 === 0 ? 2 : 3,
            },
          ]}
        />
      ))}
    </View>
  );
}

export function UserHeader() {
  return (
    <View style={styles.container}>
      <View style={styles.headerTop}>
        <Text style={[userType.logo, styles.logo]}>FAUNA_LOG</Text>
        <BarcodeDecor />
      </View>
      <Text style={[userType.intro, styles.intro]}>
        Urban wildlife monitoring system. Record sightings, identify species, and
        build a collective database of city nature encounters. We rely on citizen
        scientists for accurate mapping.{' '}
        <Text style={styles.arrow}>→</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 3,
    borderBottomColor: userColors.ink,
    gap: 12,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  logo: {
    color: userColors.ink,
  },
  barcode: {
    flexDirection: 'row',
    height: 24,
    alignItems: 'stretch',
  },
  bar: {
    backgroundColor: userColors.ink,
    height: '100%',
  },
  intro: {
    color: userColors.ink,
    maxWidth: '90%',
  },
  arrow: {
    fontWeight: 'bold',
  },
});
