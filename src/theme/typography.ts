import { Platform, TextStyle } from 'react-native';

const systemFont = Platform.select({ ios: 'System', default: 'Roboto' });

export const cityType = {
  heroTitle: {
    fontFamily: 'PlayfairDisplay_500Medium',
    fontSize: 42,
    lineHeight: 44,
    letterSpacing: -0.8,
  } as TextStyle,
  listTitle: {
    fontFamily: 'PlayfairDisplay_500Medium',
    fontSize: 26,
    lineHeight: 29,
    letterSpacing: -0.5,
  } as TextStyle,
  appTitle: {
    fontFamily: 'PlayfairDisplay_500Medium',
    fontSize: 20,
    lineHeight: 24,
  } as TextStyle,
  subtitle: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
  } as TextStyle,
  meta: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    letterSpacing: 0.1,
  } as TextStyle,
  body: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    letterSpacing: 0.1,
  } as TextStyle,
  sectionHeader: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    color: '#666',
  } as TextStyle,
};

export const userType = {
  logo: {
    fontSize: 32,
    fontWeight: '900' as const,
    letterSpacing: -2,
  } as TextStyle,
  speciesName: {
    fontSize: 17,
    fontWeight: '900' as const,
    letterSpacing: -0.5,
    textTransform: 'uppercase',
  } as TextStyle,
  label: {
    fontSize: 9.5,
    fontWeight: '700' as const,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  } as TextStyle,
  value: {
    fontSize: 13,
    fontWeight: '600' as const,
    letterSpacing: -0.3,
    textTransform: 'uppercase',
  } as TextStyle,
  boldText: {
    fontWeight: '900' as const,
    letterSpacing: -0.7,
  } as TextStyle,
  intro: {
    fontSize: 11,
    fontWeight: '500' as const,
    lineHeight: 14.5,
    textTransform: 'none',
  } as TextStyle,
  sectionHeader: {
    fontSize: 13,
    fontWeight: '800' as const,
    textTransform: 'uppercase',
  } as TextStyle,
  actionTitle: {
    fontSize: 18,
    fontWeight: '900' as const,
    letterSpacing: -0.5,
    textTransform: 'uppercase',
  } as TextStyle,
};
