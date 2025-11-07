import { usePartyOnMessage } from '@/party';
import { Text, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
  Easing,
  withRepeat,
} from 'react-native-reanimated';

const ANGLE = 10;
const TIME = 200;
const EASING = Easing.elastic(1.5);

export default function HomeScreen() {
  const rotation = useSharedValue(0);
  usePartyOnMessage((event) => {
    if (event.includes('wave')) {
      rotation.value = withSequence(
        // deviate left to start from -ANGLE
        withTiming(-ANGLE, { duration: TIME / 2, easing: EASING }),
        // wobble between -ANGLE and ANGLE 7 times
        withRepeat(
          withTiming(ANGLE, {
            duration: TIME,
            easing: EASING,
          }),
          2,
          true
        ),
        // go back to 0 at the end
        withTiming(0, { duration: TIME / 2, easing: EASING })
      );
    }
  });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transformOrigin: 'bottom center',
      transform: [{ rotateZ: `${rotation.value}deg` }],
    };
  });

  return (
    <View className={styles.container}>
      <Animated.View style={animatedStyle}>
        <Text className={styles.title}>👋</Text>
      </Animated.View>
    </View>
  );
}

const styles = {
  container: 'flex flex-1 bg-white items-center justify-center',
  title: 'text-[100px]',
};
