import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import HomeScreen from './screens/HomeScreen';
import ToWakeUpScreen from './screens/ToWakeUpScreen';
import FallAsleepScreen from './screens/FallAsleepScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}> 
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          {/* Si usas la navegación más adelante, ya las tienes listas */}
          <Stack.Screen name="ToWakeUp" component={ToWakeUpScreen} />
          <Stack.Screen name="FallAsleep" component={FallAsleepScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}