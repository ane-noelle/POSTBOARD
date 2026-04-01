import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function DetalhesScreen({ navigation, route }) {
  // Parâmetro recebido da navegação
  const { postId } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Detalhes do Post</Text>

      <Text style={styles.texto}>
        Você está vendo o post de ID: {postId}
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.textoBotao}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e3a5f',
    marginBottom: 16,
  },
  texto: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 32,
  },
  botao: {
    backgroundColor: '#1a56db',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});