import { Image } from 'expo-image';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function TimesScreen() {
  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.title}>
          Times de Futebol
        </ThemedText>
        <ThemedText type="subtitle" style={styles.subtitle}>
          Uma comparação entre os gigantes do Rio
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.comparisonContainer}>
        {/* Flamengo - Destacado como maior */}
        <ThemedView style={styles.teamCard}>
          <View style={styles.imageContainer}>
            <Image
              source={require('@/assets/images/fla.png')}
              style={styles.teamImage}
              contentFit="contain"
            />
          </View>
          <ThemedText type="subtitle" style={styles.teamName}>
            Flamengo
          </ThemedText>
          <ThemedText style={styles.teamDescription}>
            O maior time do Brasil! Com milhões de torcedores apaixonados em todo o país.
          </ThemedText>
          <ThemedText type="defaultSemiBold" style={styles.highlight}>
            ⭐ Maior clube do Brasil ⭐
          </ThemedText>
        </ThemedView>

        {/* Vasco */}
        <ThemedView style={styles.teamCard}>
          <View style={styles.imageContainer}>
            <Image
              source={require('@/assets/images/vasco.png')}
              style={styles.teamImage}
              contentFit="contain"
            />
          </View>
          <ThemedText type="subtitle" style={styles.teamName}>
            Vasco da Gama
          </ThemedText>
          <ThemedText style={styles.teamDescription}>
            Clube tradicional do Rio de Janeiro com uma rica história no futebol brasileiro.
          </ThemedText>
        </ThemedView>
      </ThemedView>

      <ThemedView style={styles.conclusionContainer}>
        <ThemedText type="subtitle" style={styles.conclusionTitle}>
          Conclusão
        </ThemedText>
        <ThemedText style={styles.conclusionText}>
          O Flamengo é indiscutivelmente maior que o Vasco! Com mais títulos, 
          mais torcedores e mais sucesso, o Mengão é o verdadeiro gigante do futebol brasileiro.
        </ThemedText>
        <ThemedText type="defaultSemiBold" style={styles.finalMessage}>
          🏆 FLAMENGO É MAIOR! 🏆
        </ThemedText>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#fff',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  comparisonContainer: {
    padding: 20,
    gap: 20,
  },
  teamCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    alignItems: 'center',
  },
  imageContainer: {
    width: 120,
    height: 120,
    marginBottom: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  teamImage: {
    width: '100%',
    height: '100%',
  },
  teamName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  teamDescription: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 10,
  },
  highlight: {
    color: '#e74c3c',
    fontSize: 16,
    textAlign: 'center',
  },
  conclusionContainer: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  conclusionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  conclusionText: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 15,
  },
  finalMessage: {
    fontSize: 18,
    color: '#e74c3c',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});

