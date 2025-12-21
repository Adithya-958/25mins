import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Text,
} from 'react-native';
import { useSelector } from 'react-redux';

export default function DeliveryHome({ navigation }) {
  const { deliveryOrders } = useSelector((state) => state.delivery);
  const [orders, setOrders] = useState([
    {
      id: 'ORD-001',
      customerName: 'Raj Kumar',
      status: 'assigned',
      totalItems: 5,
      shopCount: 2,
      distance: '2.3 km',
      estimatedTime: '18 mins',
    },
    {
      id: 'ORD-002',
      customerName: 'Priya Singh',
      status: 'in_transit',
      totalItems: 3,
      shopCount: 1,
      distance: '0.8 km',
      estimatedTime: '5 mins',
    },
  ]);

  const renderOrder = ({ item }) => (
    <TouchableOpacity
      style={styles.orderCard}
      onPress={() =>
        navigation.navigate('RouteMap', {
          orderId: item.id,
          customerName: item.customerName,
        })
      }
    >
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.orderId}>#{item.id}</Text>
          <Text style={styles.customerName}>{item.customerName}</Text>
        </View>
        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor:
                item.status === 'assigned' ? '#FFF3CD' : '#D1ECF1',
            },
          ]}
        >
          <Text
            style={[
              styles.statusText,
              {
                color:
                  item.status === 'assigned' ? '#856404' : '#0C5460',
              },
            ]}
          >
            {item.status === 'assigned' ? '🔔 Assigned' : '🚚 In Transit'}
          </Text>
        </View>
      </View>

      <View style={styles.orderDetails}>
        <View style={styles.detail}>
          <Text style={styles.detailLabel}>Items</Text>
          <Text style={styles.detailValue}>{item.totalItems}</Text>
        </View>
        <View style={styles.detail}>
          <Text style={styles.detailLabel}>Shops</Text>
          <Text style={styles.detailValue}>{item.shopCount}</Text>
        </View>
        <View style={styles.detail}>
          <Text style={styles.detailLabel}>Distance</Text>
          <Text style={styles.detailValue}>{item.distance}</Text>
        </View>
        <View style={styles.detail}>
          <Text style={styles.detailLabel}>ETA</Text>
          <Text style={styles.detailValue}>{item.estimatedTime}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.startButton}>
        <Text style={styles.startButtonText}>
          {item.status === 'assigned' ? 'Start Delivery' : 'Continue'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🚴 Deliveries</Text>
        <View style={styles.earningsBox}>
          <Text style={styles.earningsLabel}>Today's Earnings</Text>
          <Text style={styles.earningsAmount}>₹450</Text>
        </View>
      </View>

      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={renderOrder}
        contentContainerStyle={styles.ordersList}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  earningsBox: {
    backgroundColor: '#f0f8ff',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#4ECDC4',
  },
  earningsLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  earningsAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4ECDC4',
  },
  ordersList: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  orderCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  orderId: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  customerName: {
    fontSize: 13,
    color: '#666',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  orderDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginBottom: 12,
  },
  detail: {
    alignItems: 'center',
    flex: 1,
  },
  detailLabel: {
    fontSize: 11,
    color: '#999',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  startButton: {
    backgroundColor: '#FF6B6B',
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});
