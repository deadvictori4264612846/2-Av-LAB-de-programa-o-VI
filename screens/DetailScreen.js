import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function DetailScreen({ route, navigation }) {
  const { item } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.text}>{item.subtitle}</Text>
      <View style={{ marginTop: 20 }}>
        <Button title="Abrir Câmera" onPress={() => navigation.navigate('CameraScreen')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111', padding: 20 },
  title: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  text: { color: '#ccc', marginTop: 10 },
});
