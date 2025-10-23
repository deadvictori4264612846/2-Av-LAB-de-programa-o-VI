import React from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.title}>Requisitos da 2ª Prova</Text>
      <Text style={styles.text}>- Telas completas e navegáveis</Text>
      <Text style={styles.text}>- FlatList otimizada</Text>
      <Text style={styles.text}>- Câmera, GPS, Rede funcionando</Text>
      <Text style={styles.text}>- Código limpo e organizado</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#111' },
  title: { color: '#fff', fontWeight: 'bold', fontSize: 20, marginBottom: 10 },
  text: { color: '#ccc', marginBottom: 5 },
});
