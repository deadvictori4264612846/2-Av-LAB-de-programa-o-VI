import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import ListScreen from '../screens/ListScreen';
import DetailScreen from '../screens/DetailScreen';
import CameraScreen from '../screens/CameraScreen';
import AboutScreen from '../screens/AboutScreen';

const Stack = createNativeStackNavigator();

export default function RootStack() {
  return (
    <Stack.Navigator initialRouteName="HomeScreen">
      <Stack.Screen name="HomeScreen" component={HomeScreen} options={{ title: '2ª PROVA' }} />
      <Stack.Screen name="ListScreen" component={ListScreen} options={{ title: 'Lista' }} />
      <Stack.Screen name="DetailScreen" component={DetailScreen} options={{ title: 'Detalhes' }} />
      <Stack.Screen name="CameraScreen" component={CameraScreen} options={{ title: 'Câmera' }} />
      <Stack.Screen name="AboutScreen" component={AboutScreen} options={{ title: 'Sobre' }} />
    </Stack.Navigator>
  );
}
