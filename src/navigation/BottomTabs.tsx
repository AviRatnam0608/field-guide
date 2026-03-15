import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { CityDashboardScreen } from '../screens/CityDashboardScreen';
import { UserDashboardScreen } from '../screens/UserDashboardScreen';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { TabBar } from '../components/shared/TabBar';

const Tab = createBottomTabNavigator();

function MapScreen() {
  return <PlaceholderScreen title="Map" />;
}

function IdentifyScreen() {
  return <PlaceholderScreen title="Identify" />;
}

export function BottomTabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Feed" component={CityDashboardScreen} />
      <Tab.Screen name="Map" component={MapScreen} />
      <Tab.Screen name="Identify" component={IdentifyScreen} />
      <Tab.Screen name="Journal" component={UserDashboardScreen} />
    </Tab.Navigator>
  );
}
