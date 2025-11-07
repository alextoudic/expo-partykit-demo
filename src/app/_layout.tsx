import '../../global.css';

import Constants from 'expo-constants';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Stack } from 'expo-router';
import { PartyRoot } from '@/party';

const HOST_URI = Constants.expoConfig?.hostUri?.split(':')[0] ?? '127.0.0.1';
const PARTY_HOST = __DEV__ ? `${HOST_URI}:1999` : 'project-name.username.partykit.dev';

export default function Layout() {
  return (
    <PartyRoot host={PARTY_HOST}>
      <GestureHandlerRootView>
        <Stack screenOptions={{ headerShown: false }} />
      </GestureHandlerRootView>
    </PartyRoot>
  );
}
