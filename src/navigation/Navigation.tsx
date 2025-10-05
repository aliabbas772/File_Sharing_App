import { View, Text } from 'react-native'
import React, { FC } from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { navigationRef } from '../utils/NavigationUtil.tsx';
import SplashScreen from '../screens/SplashScreen.tsx';
import HomeScreen from '../screens/HomeScreen.tsx';
import SendScreen from '../screens/SendScreen.tsx';
import ConnectionScreen from '../screens/ConnectionScreen.tsx';
import ReceiveScreen from '../screens/ReceiveScreen.tsx';
import ReceivedFileScreen from '../screens/ReceivedFileScreen.tsx';
import { TCPProvider } from '../service/TCPProvider.tsx';

const Stack = createNativeStackNavigator();

const Navigation:FC = () => {
  return (
    <TCPProvider>
    <NavigationContainer ref={navigationRef}>
        <Stack.Navigator
          initialRouteName='SplashScreen'
          screenOptions={{headerShown: false}}
        >
            <Stack.Screen name="SplashScreen" component={SplashScreen} />
            <Stack.Screen name="HomeScreen" component={HomeScreen} />
            <Stack.Screen name="SendScreen" component={SendScreen} />  
            <Stack.Screen name="ReceiveScreen" component={ReceiveScreen} />  
            <Stack.Screen name="ConnectionScreen" component={ConnectionScreen} />
            <Stack.Screen name="ReceivedFileScreen" component={ReceivedFileScreen} />
        </Stack.Navigator>
    </NavigationContainer>
    </TCPProvider>
  )
}

export default Navigation