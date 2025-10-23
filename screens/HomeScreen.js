import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function TelaInicial({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo à 2ª AV de LAB. de Programação VI</Text>
      <Button title="Ir para Lista" onPress={() => navigation.navigate('ListScreen')} />
      <View style={{ height: 10 }} />
      <Button title="Ver Sobre" onPress={() => navigation.navigate('AboutScreen')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#111' },
  title: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
});
