import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  ScrollView,
  Alert,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { setUser } from '../../redux/slices/authSlice';

export default function RoleSelectionScreen({ navigation }) {
  const dispatch = useDispatch();
  const [selectedRole, setSelectedRole] = useState(null);

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
  };

  const handleContinue = () => {
    if (!selectedRole) {
      Alert.alert('Please select a role');
      return;
    }

    // Navigate to login/signup based on role
    navigation.navigate('Auth', {
      screen: 'Login',
      params: { role: selectedRole },
    });
  };

  const roles = [
    {
      id: 'customer',
      name: 'Customer',
      description: 'Order from multiple shops',
      emoji: '🛍️',
      color: '#FF6B6B',
    },
    {
      id: 'shopkeeper',
      name: 'Shop Owner',
      description: 'Manage your shop inventory',
      emoji: '🏪',
      color: '#4ECDC4',
    },
    {
      id: 'delivery',
      name: 'Delivery Partner',
      description: 'Earn by delivering orders',
      emoji: '🚴',
      color: '#FFE66D',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome to 25mins</Text>
        <Text style={styles.subtitle}>Quick Commerce in 20 Minutes</Text>
      </View>

      <View style={styles.rolesContainer}>
        {roles.map((role) => (
          <TouchableOpacity
            key={role.id}
            style={[
              styles.roleCard,
              selectedRole === role.id && [
                styles.roleCardSelected,
                { borderColor: role.color, borderWidth: 3 },
              ],
            ]}
            onPress={() => handleRoleSelect(role.id)}
          >
            <Text style={styles.roleEmoji}>{role.emoji}</Text>
            <Text style={styles.roleName}>{role.name}</Text>
            <Text style={styles.roleDescription}>{role.description}</Text>
            {selectedRole === role.id && (
              <View style={[styles.checkmark, { backgroundColor: role.color }]}>
                <Text style={styles.checkmarkText}>✓</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={[
          styles.continueButton,
          !selectedRole && styles.continueButtonDisabled,
        ]}
        onPress={handleContinue}
        disabled={!selectedRole}
      >
        <Text style={styles.continueButtonText}>Continue as {selectedRole}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingTop: 40,
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  rolesContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  roleCard: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 24,
    marginBottom: 16,
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  roleCardSelected: {
    backgroundColor: '#f0f8ff',
  },
  roleEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  roleName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  roleDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  continueButton: {
    marginHorizontal: 20,
    marginBottom: 30,
    backgroundColor: '#FF6B6B',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  continueButtonDisabled: {
    backgroundColor: '#ddd',
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
