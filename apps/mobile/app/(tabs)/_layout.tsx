import { Tabs } from 'expo-router';

import {
  CaminoGlassTabBar,
  type CaminoGlassTabBarProps,
} from '@/components/navigation/CaminoGlassTabBar';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => (
        <CaminoGlassTabBar
          state={props.state}
          descriptors={props.descriptors}
          navigateToTab={props.navigateToTab}
          insets={props.insets}
          emitter={props.emitter as CaminoGlassTabBarProps['emitter']}
        />
      )}
      screenOptions={{
        headerShown: useClientOnlyValue(false, true),
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: 'transparent',
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
          height: 0,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="mi-camino"
        options={{
          title: 'Mi camino',
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="diario"
        options={{
          title: 'Diario',
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="biblioteca"
        options={{
          title: 'Biblioteca',
          headerShown: false,
        }}
      />
      <Tabs.Screen name="fundamentals" options={{ href: null, headerShown: false }} />
      <Tabs.Screen name="spikes" options={{ href: null, headerShown: false }} />
    </Tabs>
  );
}