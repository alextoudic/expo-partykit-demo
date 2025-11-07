import { usePartySend } from '@/party';
import { View, Text, Pressable } from 'react-native';

export default function HomeScreen() {
  const sendMessage = usePartySend();
  const sendWave = () => {
    sendMessage('wave');
  };

  return (
    <View className={styles.container}>
      <Pressable className={styles.button} onPress={sendWave}>
        <Text className={styles.text}>Wave</Text>
      </Pressable>
    </View>
  );
}

const styles = {
  container: 'flex flex-1 bg-white items-center justify-center',
  button: 'p-4 rounded-md items-center justify-center bg-blue-500',
  text: 'text-white text-lg font-semibold text-center',
};
