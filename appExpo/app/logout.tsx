import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Logout() {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Deseja sair?</Text>

      <TouchableOpacity style={styles.botao} onPress={() => router.replace('/login')}>
        <Text style={styles.botaoTexto}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  texto: { fontSize: 20, marginBottom: 20 },
  botao: { backgroundColor: 'red', padding: 15, borderRadius: 5 },
  botaoTexto: { color: '#fff' },
});
