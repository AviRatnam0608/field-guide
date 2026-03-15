import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { cityColors, userColors } from '../../theme';

const cityLabels: Record<string, string> = {
  Feed: 'Feed',
  Map: 'Map',
  Identify: 'Identify',
  Journal: 'Journal',
};

const userLabels: Record<string, string> = {
  Feed: 'FEED',
  Map: 'MAP',
  Identify: 'LOG',
  Journal: 'USER',
};

const userIcons: Record<string, string> = {
  Feed: '◫',
  Map: '⌖',
  Identify: '⊕',
  Journal: '👤',
};

export function TabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const activeRoute = state.routes[state.index].name;
  const isBrutalist = activeRoute === 'Journal';

  if (isBrutalist) {
    return (
      <View style={[styles.brutalistNav, { paddingBottom: insets.bottom }]}>
        {state.routes.map((route, index) => {
          const isActive = state.index === index;
          return (
            <TouchableOpacity
              key={route.key}
              style={[
                styles.brutalistItem,
                isActive && styles.brutalistItemActive,
                index < state.routes.length - 1 && styles.brutalistItemBorder,
              ]}
              onPress={() => navigation.navigate(route.name)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.brutalistIcon,
                  isActive && styles.brutalistTextActive,
                ]}
              >
                {userIcons[route.name]}
              </Text>
              <Text
                style={[
                  styles.brutalistLabel,
                  isActive && styles.brutalistTextActive,
                ]}
              >
                {userLabels[route.name]}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  }

  return (
    <View style={[styles.cityNav, { paddingBottom: insets.bottom }]}>
      {state.routes.map((route, index) => {
        const isActive = state.index === index;
        const isAction = route.name === 'Identify';
        return (
          <TouchableOpacity
            key={route.key}
            style={[
              styles.cityItem,
              index < state.routes.length - 1 && styles.cityItemBorder,
              isAction && styles.cityItemAction,
            ]}
            onPress={() => navigation.navigate(route.name)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.cityLabel,
                isActive && styles.cityLabelActive,
                isAction && styles.cityLabelAction,
              ]}
            >
              {cityLabels[route.name]}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  // City (editorial) tab bar
  cityNav: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: cityColors.text,
    backgroundColor: cityColors.bg,
    height: 64,
  },
  cityItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cityItemBorder: {
    borderRightWidth: 1,
    borderRightColor: cityColors.text,
  },
  cityItemAction: {
    backgroundColor: cityColors.text,
  },
  cityLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    color: '#888',
  },
  cityLabelActive: {
    color: cityColors.text,
    fontFamily: 'Inter_500Medium',
  },
  cityLabelAction: {
    color: cityColors.bg,
    fontFamily: 'Inter_500Medium',
  },

  // Brutalist tab bar
  brutalistNav: {
    flexDirection: 'row',
    borderTopWidth: 3,
    borderTopColor: userColors.ink,
    backgroundColor: userColors.ink,
    gap: 1.5,
  },
  brutalistItem: {
    flex: 1,
    backgroundColor: userColors.bg,
    paddingVertical: 12,
    alignItems: 'center',
    gap: 4,
  },
  brutalistItemActive: {
    backgroundColor: userColors.ink,
  },
  brutalistItemBorder: {},
  brutalistIcon: {
    fontSize: 18,
    lineHeight: 22,
    color: userColors.ink,
  },
  brutalistLabel: {
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    color: userColors.ink,
  },
  brutalistTextActive: {
    color: userColors.bg,
  },
});
