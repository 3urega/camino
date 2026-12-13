import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CaminoText } from '@/components/ui/CaminoText';
import { useCaminoTheme } from '@/theme';

export type HomeTopBarProps = {
  onDevInfoPress?: () => void;
};

export function HomeTopBar({ onDevInfoPress }: HomeTopBarProps) {
  const { theme } = useCaminoTheme();
  const insets = useSafeAreaInsets();
  const { colors, spacing } = theme;

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.bar,
        {
          paddingTop: insets.top + spacing.xs,
          paddingHorizontal: spacing.lg,
        },
      ]}>
      <View pointerEvents="box-none" style={styles.row}>
        <CaminoText variant="subtitle" color="text" style={styles.wordmark}>
          Camino
        </CaminoText>
        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Notificaciones"
            hitSlop={8}
            onPress={() => undefined}
            style={({ pressed }) => [styles.iconBtn, { opacity: pressed ? 0.5 : 1 }]}>
            <SymbolView
              name={{ ios: 'bell', android: 'notifications', web: 'notifications' }}
              size={22}
              tintColor={colors.textMuted}
            />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Ajustes"
            hitSlop={8}
            onPress={() => undefined}
            style={({ pressed }) => [styles.iconBtn, { opacity: pressed ? 0.5 : 1 }]}>
            <SymbolView
              name={{ ios: 'gearshape', android: 'settings', web: 'settings' }}
              size={22}
              tintColor={colors.textMuted}
            />
          </Pressable>
          {onDevInfoPress ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Información y desarrollo"
              hitSlop={8}
              onPress={onDevInfoPress}
              style={({ pressed }) => [styles.iconBtn, { opacity: pressed ? 0.5 : 1 }]}>
              <SymbolView
                name={{ ios: 'info.circle', android: 'info', web: 'info' }}
                size={20}
                tintColor={colors.textMuted}
              />
            </Pressable>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    zIndex: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  wordmark: {
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  iconBtn: {
    padding: 6,
  },
});