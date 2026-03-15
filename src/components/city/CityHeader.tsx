import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from 'react-native';
import Svg, { Path, Circle, Line } from 'react-native-svg';
import { cityColors, cityType } from '../../theme';

export function CityHeader() {
  return (
    <View style={styles.container}>
      <View style={styles.logoArea}>
        <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={cityColors.text} strokeWidth={2}>
          <Path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 15.3 3.6 18.2 6 20" strokeLinecap="round" />
          <Path d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12" strokeLinecap="round" />
          <Path d="M12 14C13.1046 14 14 13.1046 14 12C14 10.8954 13.1046 10 12 10" strokeLinecap="round" />
        </Svg>
        <Text style={cityType.appTitle}>Field Guide</Text>
      </View>
      <TouchableOpacity style={styles.iconBtn}>
        <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={cityColors.text} strokeWidth={1.5}>
          <Circle cx={11} cy={11} r={8} />
          <Line x1={21} y1={21} x2={16.65} y2={16.65} />
        </Svg>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: cityColors.text,
    backgroundColor: cityColors.bg,
  },
  logoArea: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    padding: 4,
  },
});
