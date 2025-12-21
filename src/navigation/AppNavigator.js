import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { useSelector } from 'react-redux';

// Auth Screens
import RoleSelectionScreen from '../screens/AuthScreen/RoleSelectionScreen';
import LoginScreen from '../screens/AuthScreen/LoginScreen';
import SignupScreen from '../screens/AuthScreen/SignupScreen';

// Customer Screens
import CustomerHomeScreen from '../screens/HomeScreen/CustomerHomeScreen';
import CartScreen from '../screens/HomeScreen/CartScreen';

// Shopkeeper Screens
import ShopkeeperHome from '../screens/ShopkeeperHome';

// Delivery Screens
import DeliveryRouteMap from '../screens/DeliveryRouteMap';
import DeliveryHome from '../screens/DeliveryHome';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Auth Navigation
function AuthNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: '#fff' },
      }}
    >
      <Stack.Screen
        name="RoleSelection"
        component={RoleSelectionScreen}
        options={{ animationEnabled: false }}
      />
      <Stack.Group screenOptions={{ presentation: 'modal' }}>
        <Stack.Screen name="Auth" component={AuthStackNavigator} />
      </Stack.Group>
    </Stack.Navigator>
  );
}

// Auth Stack (Login/Signup)
function AuthStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
    </Stack.Navigator>
  );
}

// Customer Bottom Tab Navigator
function CustomerTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#FF6B6B',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: '#eee',
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          marginTop: 4,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={CustomerHomeScreen}
        options={{
          tabBarLabel: 'Shop',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🛍️</Text>,
        }}
      />
      <Tab.Screen
        name="Orders"
        component={CartScreen}
        options={{
          tabBarLabel: 'Orders',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>📦</Text>,
        }}
      />
      <Tab.Screen
        name="Account"
        component={CustomerHomeScreen}
        options={{
          tabBarLabel: 'Account',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>👤</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

// Customer Stack Navigator
function CustomerNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="CustomerTabs" component={CustomerTabNavigator} />
      <Stack.Screen name="Cart" component={CartScreen} />
    </Stack.Navigator>
  );
}

// Shopkeeper Navigator
function ShopkeeperNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="ShopOrders" component={ShopkeeperHome} />
    </Stack.Navigator>
  );
}

// Delivery Navigator
function DeliveryNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="DeliveryHome" component={DeliveryHome} />
      <Stack.Screen name="RouteMap" component={DeliveryRouteMap} />
    </Stack.Navigator>
  );
}

// Main App Navigator
export default function AppNavigator() {
  const { isAuthenticated, userRole } = useSelector((state) => state.auth);

  return (
    <NavigationContainer>
      {!isAuthenticated ? (
        <AuthNavigator />
      ) : userRole === 'customer' ? (
        <CustomerNavigator />
      ) : userRole === 'shopkeeper' ? (
        <ShopkeeperNavigator />
      ) : userRole === 'delivery' ? (
        <DeliveryNavigator />
      ) : (
        <AuthNavigator />
      )}
    </NavigationContainer>
  );
}
