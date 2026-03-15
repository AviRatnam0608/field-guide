import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { UserStats } from '../../data/types';
import { userColors, userType, borderWidth } from '../../theme';

interface StatsBlockProps {
  stats: UserStats;
}

export function StatsBlock({ stats }: StatsBlockProps) {
  return (
    <View style={styles.container}>
      <View style={styles.mainRow}>
        <View style={styles.labelCell}>
          <Text style={[userType.speciesName, styles.areaLabel]}>
            AREA{'\n'}STATS
          </Text>
        </View>
        <View style={styles.dataCol}>
          <View style={styles.dataRow}>
            <View style={[styles.dataCell, styles.dataCellBorder]}>
              <Text style={[userType.label, styles.cellLabel]}>TOTAL LOGS</Text>
              <Text style={[userType.value, styles.cellValue]}>{stats.totalLogs}</Text>
            </View>
            <View style={styles.dataCell}>
              <Text style={[userType.label, styles.cellLabel]}>ACTIVE</Text>
              <Text style={[userType.value, styles.cellValue]}>{stats.activeObservers}</Text>
            </View>
          </View>
          <View style={styles.bottomCell}>
            <Text style={[userType.label, styles.cellLabel]}>MOST SPOTTED</Text>
            <Text style={[userType.value, styles.cellValue]}>{stats.mostSpotted}</Text>
          </View>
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
  },
  mainRow: {
    flexDirection: 'row',
    gap: 1.5,
  },
  labelCell: {
    width: '40%',
    backgroundColor: userColors.ink,
    paddingHorizontal: 16,
    paddingVertical: 12,
    justifyContent: 'center',
  },
  areaLabel: {
    color: userColors.bg,
    fontSize: 17,
    lineHeight: 20,
  },
  dataCol: {
    flex: 1,
    gap: 1.5,
  },
  dataRow: {
    flexDirection: 'row',
    gap: 1.5,
  },
  dataCell: {
    flex: 1,
    backgroundColor: userColors.bg,
    paddingHorizontal: 10,
    paddingVertical: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dataCellBorder: {},
  bottomCell: {
    backgroundColor: userColors.bg,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  cellLabel: {
    color: userColors.ink,
  },
  cellValue: {
    color: userColors.ink,
  },
});
