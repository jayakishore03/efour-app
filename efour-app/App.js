import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.brandTitle}>EFOUR</Text>
      <Text style={styles.subtitle}>Eat • Enjoy • Entertainment</Text>
      
      <View style={styles.card}>
        <Text style={styles.welcomeText}>Welcome to the official Efour App!</Text>
        <Text style={styles.infoText}>
          Scan this QR code in the Expo Go app on your phone to see your app in action.
        </Text>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  brandTitle: {
    fontSize: 48,
    fontWeight: '900',
    color: '#FF5E14',
    letterSpacing: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 40,
    opacity: 0.8,
  },
  card: {
    backgroundColor: '#1a1a1a',
    padding: 30,
    borderRadius: 20,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#aaa',
    textAlign: 'center',
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#FF5E14',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginTop: 40,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
