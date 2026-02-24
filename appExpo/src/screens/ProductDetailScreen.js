import { View, Text, Image } from 'react-native';
import { useEffect, useState } from 'react';
import api from '../services/api';

export default function ProductDetailScreen({ route }) {
  const { id } = route.params;
  const [product, setProduct] = useState(null);

  useEffect(() => {
    async function loadProduct() {
      const response = await api.get(`/products/${id}`);
      setProduct(response.data);
    }
    loadProduct();
  }, []);

  if (!product) return <Text>Carregando...</Text>;

  return (
    <View>
      <Image source={{ uri: product.thumbnail }} style={{ width: 200, height: 200 }} />
      <Text>{product.title}</Text>
      <Text>{product.description}</Text>
      <Text>Preço: R$ {product.price}</Text>
      <Text>Desconto: {product.discountPercentage}%</Text>
    </View>
  );
}
