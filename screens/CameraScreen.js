// screens/CameraScreen.js
import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Location from 'expo-location';
import * as Network from 'expo-network';
// SDK 54: use a API legacy para copyAsync sem aviso
import * as FileSystem from 'expo-file-system/legacy';

export default function CameraScreen() {
  const cameraRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [photoUri, setPhotoUri] = useState(null);
  const [coords, setCoords] = useState(null);
  const [net, setNet] = useState(null);

  useEffect(() => {
    (async () => {
      // Localização
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        setCoords(loc.coords);
      }
      // Rede
      const n = await Network.getNetworkStateAsync();
      setNet(n);
    })();
  }, []);

  if (!permission) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Carregando permissões…</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Permissão da câmera é necessária.</Text>
        <TouchableOpacity style={styles.btn} onPress={requestPermission}>
          <Text style={styles.btnText}>Permitir câmera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePicture = async () => {
    try {
      if (!cameraRef.current) return;
      const photo = await cameraRef.current.takePictureAsync();
      setPhotoUri(photo.uri);

      // Salvar cópia local (compatível no SDK 54)
      const dest = FileSystem.documentDirectory + `photo-${Date.now()}.jpg`;
      await FileSystem.copyAsync({ from: photo.uri, to: dest });

      Alert.alert('Foto', 'Imagem capturada e salva localmente.');
    } catch (e) {
      Alert.alert('Erro ao tirar foto', String(e));
    }
  };

  return (
    <View style={styles.container}>
      {photoUri ? (
        <>
          <Image source={{ uri: photoUri }} style={styles.preview} />
          <Text style={styles.info}>
            Localização: {coords ? `${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}` : '—'}
          </Text>
          <Text style={styles.info}>Rede: {net?.type ?? '—'}</Text>

          <TouchableOpacity style={[styles.btn, { marginTop: 12 }]} onPress={() => setPhotoUri(null)}>
            <Text style={styles.btnText}>Tirar outra</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <CameraView
            ref={cameraRef}
            style={styles.camera}
            facing="back"          // "front" para câmera frontal
            enableTorch={false}
          />
          <TouchableOpacity style={styles.capture} onPress={takePicture}>
            <Text style={styles.btnText}>Capturar</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  camera: { flex: 1, width: '100%' },
  preview: { flex: 1, width: '100%', resizeMode: 'contain' },
  capture: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    backgroundColor: '#6b46c1',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 40
  },
  btn: { backgroundColor: '#6b46c1', padding: 12, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700' },
  text: { color: '#fff' },
  info: { color: '#fff', padding: 8 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#000' },
});
