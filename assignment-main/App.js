
import 'react-native-gesture-handler';
import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';

import CustomerListScreen from './screens/CustomerListScreen';
import PaymentScreen from './screens/PaymentScreen';
import HistoryScreen from './screens/HistoryScreen';





const Stack = createStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="CustomerList">
                <Stack.Screen
                    name="CustomerList"
                    component={CustomerListScreen}
                    options={{ title: 'Customer Loans' }}
                />
                <Stack.Screen
                    name="Payment"
                    component={PaymentScreen}
                    options={{ title: 'Make Payment' }}
                />
                <Stack.Screen
                    name="History"
                    component={HistoryScreen}
                    options={{ title: 'Payment History' }}
                />
            </Stack.Navigator>
            <StatusBar style="auto" />
        </NavigationContainer>
    );
}