import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CityHeader } from '../components/city/CityHeader';
import { HeroCard } from '../components/city/HeroCard';
import { SightingRow } from '../components/city/SightingRow';
import { citySightings } from '../data/citySightings';
import { cityColors, cityType } from '../theme';

export function CityDashboardScreen() {
  const insets = useSafeAreaInsets();
  const featured = citySightings.find((s) => s.isFeatured);
  const others = citySightings.filter((s) => !s.isFeatured);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <CityHeader />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {featured && <HeroCard sighting={featured} />}

        <View style={styles.feedHeader}>
          <Text style={cityType.sectionHeader}>Recent Local Sightings</Text>
        </View>

        {others.map((sighting, index) => (
          <SightingRow
            key={sighting.id}
            sighting={sighting}
            highlighted={index === 1}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cityColors.bg,
  },
  scrollView: {
    flex: 1,
  },
  feedHeader: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: cityColors.text,
  },
});
