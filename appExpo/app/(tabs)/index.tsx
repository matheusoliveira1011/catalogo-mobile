import { router } from 'expo-router';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const produtos = [
  { id: '1', nome: 'Camisa', preco: 'R$ 50,00' },
  { id: '2', nome: 'Tênis', preco: 'R$ 120,00' },
  { id: '3', nome: 'Calça', preco: 'R$ 80,00' },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Catálogo de Produtos</Text>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: '/detalhes',
                params: { nome: item.nome, preco: item.preco },
              })
            }
          >
            <Text style={styles.nome}>{item.nome}</Text>
            <Text>{item.preco}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    padding: 15,
    backgroundColor: '#eee',
    marginBottom: 10,
    borderRadius: 8,
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
