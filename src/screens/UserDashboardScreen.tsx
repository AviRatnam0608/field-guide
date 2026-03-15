import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { UserHeader } from '../components/user/UserHeader';
import { ActionBlock } from '../components/user/ActionBlock';
import { SightingCard } from '../components/user/SightingCard';
import { StatsBlock } from '../components/user/StatsBlock';
import { userSightings, userStats } from '../data/userSightings';
import { userColors, userType } from '../theme';

export function UserDashboardScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <UserHeader />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ActionBlock />

        <View style={styles.feedHeader}>
          <Text style={userType.sectionHeader}>RECENT ENCOUNTERS</Text>
          <Text style={[userType.sectionHeader, { letterSpacing: 2 }]}>↑↑↑↑</Text>
        </View>

        {userSightings.map((sighting) => (
          <SightingCard key={sighting.id} sighting={sighting} />
        ))}

        <StatsBlock stats={userStats} />

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: userColors.bg,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 16,
  },
  feedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
