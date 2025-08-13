import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Bem-vindo ao maior time do mundo!
      </ThemedText>

      <Image
        source={require('@/assets/images/fla.png')}
        style={styles.logo}
        contentFit="contain" 
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff', 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 20,
  },
  title: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#d90000',
    fontWeight: 'bold',
  },
  logo: {
    width: 250, 
    height: 250, 
  },
});
