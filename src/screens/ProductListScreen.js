import { View, Text, FlatList, TouchableOpacity, Image, Button } from 'react-native';
import { useEffect, useState } from 'react';
import api from '../services/api';

export default function ProductListScreen({ navigation }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts("mens-shirts");
  }, []);

  async function loadProducts(category) {
    try {
      const response = await api.get(`/products/category/${category}`);
      setProducts(response.data.products);
    } catch (error) {
      alert("Erro ao carregar produtos");
    }
  }

  return (
    <View>
      <Text style={{ fontSize: 20 }}>Produtos</Text>
      <Button title="Masculino" onPress={() => loadProducts("mens-shirts")} />
      <Button title="Feminino" onPress={() => loadProducts("womens-dresses")} />

      <FlatList
        data={products}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate("Details", { id: item.id })}>
            <Image source={{ uri: item.thumbnail }} style={{ width: 100, height: 100 }} />
            <Text>{item.title}</Text>
            <Text>R$ {item.price}</Text>
          </TouchableOpacity>
        )}
      />

      <Button title="Logout" onPress={() => navigation.navigate("Login")} />
    </View>
  );
}
