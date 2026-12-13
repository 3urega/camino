import { View } from 'react-native';

import { HomeScreen } from '@/features/home/screens/HomeScreen';
import { useCaminoTheme } from '@/theme';

/** Design preview wrapper — same Home as product, inset for tab bar height. */
export function HomeReferenceBlock() {
  const { theme } = useCaminoTheme();

  return (
    <View
      style={{
        borderRadius: theme.radii.xl,
        overflow: 'hidden',
      }}>
      <HomeScreen extraBottomPadding={72} />
    </View>
  );
}