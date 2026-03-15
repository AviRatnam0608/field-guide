import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { userColors, userType, borderWidth } from '../../theme';

export function ActionBlock() {
  return (
    <TouchableOpacity style={styles.container} activeOpacity={0.8}>
      <View style={styles.titleRow}>
        <Text style={[userType.actionTitle, styles.titleText]}>
          RECORD NEW SIGHTING
        </Text>
      </View>
      <View style={styles.metaRow}>
        <View style={[styles.metaCell, styles.metaCellBorder]}>
          <Text style={[userType.label, styles.metaLabel]}>CURRENT LOC</Text>
          <Text style={[userType.value, styles.metaValue]}>SECTOR 7G</Text>
        </View>
        <View style={styles.metaCell}>
          <Text style={[userType.label, styles.metaLabel]}>TIME</Text>
          <Text style={[userType.value, styles.metaValue]}>14:22H</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: borderWidth.thick,
    borderColor: userColors.ink,
    borderRadius: 8,
    overflow: 'hidden',
  },
  titleRow: {
    backgroundColor: userColors.ink,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  titleText: {
    color: userColors.bg,
  },
  metaRow: {
    flexDirection: 'row',
    borderTopWidth: 1.5,
    borderTopColor: userColors.ink,
  },
  metaCell: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: userColors.bg,
  },
  metaCellBorder: {
    borderRightWidth: 1.5,
    borderRightColor: userColors.ink,
  },
  metaLabel: {
    color: userColors.ink,
  },
  metaValue: {
    color: userColors.ink,
  },
});
