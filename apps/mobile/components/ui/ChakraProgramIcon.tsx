import { View } from 'react-native';

import { useCaminoTheme } from '@/theme';
import {
  programThemes,
  type ProgramId,
} from '@/theme/tokens/program-themes';

export type ChakraIconSize = 'sm' | 'md' | 'lg';

const SIZE_PX: Record<ChakraIconSize, number> = {
  sm: 36,
  md: 48,
  lg: 64,
};

export type ChakraProgramIconProps = {
  programId: ProgramId;
  active?: boolean;
  size?: ChakraIconSize;
  accessibilityLabel?: string;
};

export function ChakraProgramIcon({
  programId,
  active = false,
  size = 'md',
  accessibilityLabel,
}: ChakraProgramIconProps) {
  const { theme } = useCaminoTheme();
  const program = programThemes[programId];
  const dim = SIZE_PX[size];
  const inner = dim * 0.42;

  return (
    <View
      accessibilityLabel={accessibilityLabel ?? program.label}
      style={{
        width: dim,
        height: dim,
        borderRadius: dim / 2,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: program.accent,
        opacity: active ? 1 : 0.55,
        borderWidth: active ? 1 : 0,
        borderColor: theme.colors.borderHairline,
        shadowColor: active ? program.glow : theme.colors.scrimFade,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: active ? 0.85 : 0,
        shadowRadius: active ? 10 : 0,
        elevation: active ? 4 : 0,
      }}>
      <View
        style={{
          width: inner,
          height: inner,
          borderRadius: inner / 2,
          borderWidth: 2,
          borderColor: theme.colors.text,
          opacity: 0.85,
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: inner * 0.35,
          height: inner * 0.35,
          borderRadius: inner,
          backgroundColor: theme.colors.text,
          opacity: 0.9,
        }}
      />
    </View>
  );
}