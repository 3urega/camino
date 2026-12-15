import { useLocalSearchParams } from 'expo-router';

import {
  ActivityDayScreen,
  parseActivityRouteParams,
} from '@/features/activity/screens/ActivityDayScreen';

export default function ActivityDayRoute() {
  const params = useLocalSearchParams<{
    programSlug?: string | string[];
    dayOrdinal?: string | string[];
  }>();
  const props = parseActivityRouteParams(params);
  return <ActivityDayScreen {...props} />;
}