import { SymbolView } from 'expo-symbols';
import { Platform, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

import { CaminoTabBarActiveBeam } from '@/components/navigation/CaminoTabBarActiveBeam';
import { CaminoTabBarShell } from '@/components/navigation/CaminoTabBarShell';
import {
  CAMINO_TAB_BAR_ITEMS,
  CAMINO_TAB_ROUTE_SET,
  type CaminoTabRouteName,
} from '@/components/navigation/caminoTabBarConfig';
import {
  CAMINO_TAB_BAR_LAYOUT,
  CAMINO_TAB_BAR_MATERIAL,
} from '@/components/navigation/caminoTabBarMaterial';

const M = CAMINO_TAB_BAR_MATERIAL;

/** Expo Router 58 tab bar contract (standard-navigation). */
export type CaminoGlassTabBarProps = {
  state: {
    index: number;
    routes: { key: string; name: string; params?: object }[];
  };
  descriptors: Record<
    string,
    {
      options: {
        title?: string;
        tabBarAccessibilityLabel?: string;
      };
    }
  >;
  emitter: {
    emit: <EventName extends 'tabPress' | 'tabLongPress'>(event: {
      type: EventName;
      target: string;
      canPreventDefault?: true;
    }) => { defaultPrevented?: boolean };
  };
  navigateToTab: (routeKey: string) => void;
  insets: { bottom: number; top: number; left: number; right: number };
};

function configForRoute(name: string) {
  return CAMINO_TAB_BAR_ITEMS.find((item) => item.name === name);
}

export function CaminoGlassTabBar({ state, descriptors, emitter, navigateToTab }: CaminoGlassTabBarProps) {
  const insets = useSafeAreaInsets();
  const { width: barWidth } = useWindowDimensions();
  const contentHeight = CAMINO_TAB_BAR_LAYOUT.contentHeight;
  const safeBottom = Math.max(insets.bottom, Platform.OS === 'android' ? 6 : 0);
  const totalHeight = contentHeight + safeBottom;

  const visibleRoutes = state.routes.filter((r) => CAMINO_TAB_ROUTE_SET.has(r.name));

  return (
    <View pointerEvents="box-none" style={styles.host}>
      <View style={{ width: barWidth, height: totalHeight }}>
        <CaminoTabBarShell width={barWidth} height={totalHeight} />
        <View style={[styles.row, { paddingBottom: safeBottom, minHeight: contentHeight }]}>
          {visibleRoutes.map((route) => {
            const routeIndex = state.routes.findIndex((r) => r.key === route.key);
            const focused = state.index === routeIndex;
            const config = configForRoute(route.name as CaminoTabRouteName);
            if (!config) return null;

            const { options } = descriptors[route.key];
            const label = options.title ?? config.label;
            const tint = focused ? M.active.icon : M.inactive.icon;
            const labelColor = focused ? M.active.label : M.inactive.label;

            const onPress = () => {
              const event = emitter.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              if (!focused && !event.defaultPrevented) {
                navigateToTab(route.key);
              }
            };

            const onLongPress = () => {
              emitter.emit({
                type: 'tabLongPress',
                target: route.key,
              });
            };

            return (
              <Pressable
                key={route.key}
                accessibilityRole="button"
                accessibilityState={focused ? { selected: true } : {}}
                accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
                onPress={onPress}
                onLongPress={onLongPress}
                style={styles.item}>
                <View style={styles.iconStack}>
                  {focused ? (
                    <Animated.View
                      entering={FadeIn.duration(220)}
                      exiting={FadeOut.duration(160)}
                      style={[
                        styles.glowHalo,
                        Platform.OS === 'android'
                          ? { elevation: 4, shadowColor: M.active.glow }
                          : {
                              shadowColor: M.active.icon,
                              shadowOpacity: 0.5,
                              shadowRadius: 8,
                              shadowOffset: { width: 0, height: 0 },
                            },
                      ]}
                    />
                  ) : null}
                  {focused ? <View style={styles.warmLift} /> : null}
                  <SymbolView
                    name={config.symbol as never}
                    tintColor={tint}
                    size={focused ? 25 : 23}
                  />
                </View>
                <Text
                  style={[
                    styles.label,
                    {
                      color: labelColor,
                      fontWeight: focused ? '600' : '500',
                      opacity: focused ? 1 : 0.9,
                    },
                  ]}
                  numberOfLines={1}>
                  {label}
                </Text>
                {focused ? <CaminoTabBarActiveBeam width={label.length > 8 ? 64 : 48} /> : (
                  <View style={styles.beamPlaceholder} />
                )}
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  host: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'stretch',
    paddingHorizontal: 6,
    paddingTop: 8,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 2,
    minWidth: 0,
  },
  iconStack: {
    width: 36,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowHalo: {
    position: 'absolute',
    width: 34,
    height: 22,
    borderRadius: 12,
    backgroundColor: M.active.glowWide,
  },
  warmLift: {
    position: 'absolute',
    bottom: 2,
    width: 26,
    height: 10,
    borderRadius: 8,
    backgroundColor: M.active.warmLift,
  },
  label: {
    fontSize: 11,
    letterSpacing: 0.15,
    textAlign: 'center',
  },
  beamPlaceholder: {
    height: 9,
    marginTop: 6,
  },
});