import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Text,
  Alert,
} from 'react-native';
import { useSelector } from 'react-redux';

export default function ShopkeeperOrdersScreen({ navigation }) {
  const { shopkeeperOrders } = useSelector((state) => state.orders);
  const [orders, setOrders] = useState(shopkeeperOrders);
  const [filter, setFilter] = useState('pending'); // pending, ready, completed

  useEffect(() => {
    const filtered = shopkeeperOrders.filter((order) => {
      if (filter === 'pending') return order.status === 'pending';
      if (filter === 'ready') return order.status === 'ready';
      if (filter === 'completed') return order.status === 'completed';
      return true;
    });
    setOrders(filtered);
  }, [filter, shopkeeperOrders]);

  const handleMarkReady = (orderId) => {
    Alert.alert(
      'Mark as Ready',
      'Are you sure all items are packed and ready for pickup?',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Yes, Mark Ready',
          onPress: () => {
            // TODO: Update order status in Firebase
            Alert.alert('Success', 'Order marked as ready for pickup');
          },
        },
      ]
    );
  };

  const renderOrder = ({ item }) => (
    <TouchableOpacity
      style={styles.orderCard}
      onPress={() => navigation.navigate('OrderDetail', { orderId: item.id })}
    >
      <View style={styles.orderHeader}>
        <Text style={styles.orderId}>#{item.id}</Text>
        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor:
                item.status === 'pending'
                  ? '#FFF3CD'
                  : item.status === 'ready'
                  ? '#D4EDDA'
                  : '#D1ECF1',
            },
          ]}
        >
          <Text
            style={[
              styles.statusText,
              {
                color:
                  item.status === 'pending'
                    ? '#856404'
                    : item.status === 'ready'
                    ? '#155724'
                    : '#0C5460',
              },
            ]}
          >
            {item.status.toUpperCase()}
          </Text>
        </View>
      </View>

      <View style={styles.orderDetails}>
        <Text style={styles.customerName}>Customer: {item.customerName}</Text>
        <Text style={styles.itemCount}>Items: {item.items.length}</Text>
        <Text style={styles.orderTime}>
          📅 {new Date(item.createdAt).toLocaleTimeString()}
        </Text>
      </View>

      <View style={styles.itemsList}>
        {item.items.slice(0, 2).map((product, idx) => (
          <Text key={idx} style={styles.itemName}>
            • {product.name} x{product.quantity}
          </Text>
        ))}
        {item.items.length > 2 && (
          <Text style={styles.moreItems}>
            +{item.items.length - 2} more items
          </Text>
        )}
      </View>

      {item.status === 'pending' && (
        <TouchableOpacity
          style={styles.readyButton}
          onPress={() => handleMarkReady(item.id)}
        >
          <Text style={styles.readyButtonText}>Mark as Ready</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🏪 My Orders</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
          <Text style={styles.settingsButton}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filterContainer}>
        {['pending', 'ready', 'completed'].map((status) => (
          <TouchableOpacity
            key={status}
            style={[
              styles.filterButton,
              filter === status && styles.filterButtonActive,
            ]}
            onPress={() => setFilter(status)}
          >
            <Text
              style={[
                styles.filterButtonText,
                filter === status && styles.filterButtonTextActive,
              ]}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {orders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            No {filter} orders at the moment
          </Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={renderOrder}
          contentContainerStyle={styles.ordersList}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  settingsButton: {
    fontSize: 24,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  filterButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  filterButtonActive: {
    borderBottomColor: '#FF6B6B',
  },
  filterButtonText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#999',
  },
  filterButtonTextActive: {
    color: '#FF6B6B',
    fontWeight: '600',
  },
  ordersList: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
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
    alignItems: 'center',
    marginBottom: 12,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '600',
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
    marginBottom: 12,
  },
  customerName: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  itemCount: {
    fontSize: 13,
    color: '#666',
    marginBottom: 2,
  },
  orderTime: {
    fontSize: 12,
    color: '#999',
  },
  itemsList: {
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 6,
    marginBottom: 12,
  },
  itemName: {
    fontSize: 12,
    color: '#333',
    marginVertical: 2,
  },
  moreItems: {
    fontSize: 11,
    color: '#999',
    fontStyle: 'italic',
    marginTop: 2,
  },
  readyButton: {
    backgroundColor: '#4ECDC4',
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  readyButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});
