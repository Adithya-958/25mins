import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Text,
  Alert,
  ActivityIndicator,
} from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';

export default function DeliveryRouteMap({ route, navigation }) {
  const { orderId } = route.params || {};
  const [currentLocation, setCurrentLocation] = useState({
    latitude: 28.7041,
    longitude: 77.1025, // Delhi coordinates
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
  });
  const [stops, setStops] = useState([
    {
      id: '1',
      type: 'shop',
      name: 'Apollo Pharmacy',
      latitude: 28.7035,
      longitude: 77.105,
      completed: false,
    },
    {
      id: '2',
      type: 'shop',
      name: 'Snack Zone',
      latitude: 28.702,
      longitude: 77.108,
      completed: false,
    },
    {
      id: '3',
      type: 'customer',
      name: 'Customer Address',
      latitude: 28.701,
      longitude: 77.11,
      completed: false,
    },
  ]);
  const [polylineCoords, setPolylineCoords] = useState([
    { latitude: 28.7035, longitude: 77.105 },
    { latitude: 28.702, longitude: 77.108 },
    { latitude: 28.701, longitude: 77.11 },
  ]);
  const [expandedStops, setExpandedStops] = useState(false);

  const handleStopCompleted = (stopId) => {
    Alert.alert(
      'Confirm',
      'Mark this stop as completed?',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Yes',
          onPress: () => {
            setStops(
              stops.map((stop) =>
                stop.id === stopId ? { ...stop, completed: true } : stop
              )
            );
          },
        },
      ]
    );
  };

  const handleDeliveryComplete = () => {
    Alert.alert(
      'Complete Delivery',
      'Mark this order as delivered?',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Yes',
          onPress: () => {
            Alert.alert('Success', 'Delivery completed! Payment processed.');
            navigation.goBack();
          },
        },
      ]
    );
  };

  const allCompleted = stops.every((stop) => stop.completed);

  const renderStop = ({ item }) => (
    <View
      style={[
        styles.stopCard,
        item.completed && styles.stopCardCompleted,
      ]}
    >
      <View style={styles.stopHeader}>
        <View style={styles.stopIconContainer}>
          {item.type === 'shop' ? (
            <Text style={styles.stopIcon}>🏪</Text>
          ) : (
            <Text style={styles.stopIcon}>🏠</Text>
          )}
        </View>
        <View style={styles.stopInfo}>
          <Text style={styles.stopName}>{item.name}</Text>
          <Text style={styles.stopType}>
            {item.type === 'shop' ? 'Pickup' : 'Dropoff'}
          </Text>
        </View>
        {item.completed && <Text style={styles.completedCheck}>✓</Text>}
      </View>

      {!item.completed && (
        <TouchableOpacity
          style={styles.stopButton}
          onPress={() => handleStopCompleted(item.id)}
        >
          <Text style={styles.stopButtonText}>
            {item.type === 'shop' ? 'Collected from shop' : 'Delivered'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <MapView style={styles.map} initialRegion={currentLocation}>
        {/* Current location marker */}
        <Marker
          coordinate={{
            latitude: currentLocation.latitude,
            longitude: currentLocation.longitude,
          }}
          title="You"
          pinColor="#FF6B6B"
        />

        {/* Stop markers */}
        {stops.map((stop) => (
          <Marker
            key={stop.id}
            coordinate={{
              latitude: stop.latitude,
              longitude: stop.longitude,
            }}
            title={stop.name}
            pinColor={stop.completed ? '#4ECDC4' : '#FFE66D'}
          />
        ))}

        {/* Route polyline */}
        <Polyline
          coordinates={polylineCoords}
          strokeColor="#FF6B6B"
          strokeWidth={3}
        />
      </MapView>

      <View
        style={[
          styles.bottomSheet,
          expandedStops ? styles.bottomSheetExpanded : {},
        ]}
      >
        <TouchableOpacity
          style={styles.handleBar}
          onPress={() => setExpandedStops(!expandedStops)}
        >
          <View style={styles.handle} />
        </TouchableOpacity>

        <Text style={styles.sheetTitle}>
          {allCompleted ? '✓ Ready to Deliver' : `${stops.filter((s) => s.completed).length}/${stops.length} stops completed`}
        </Text>

        <FlatList
          data={stops}
          keyExtractor={(item) => item.id}
          renderItem={renderStop}
          scrollEnabled={false}
          contentContainerStyle={styles.stopsList}
        />

        {allCompleted && (
          <TouchableOpacity
            style={styles.completeButton}
            onPress={handleDeliveryComplete}
          >
            <Text style={styles.completeButtonText}>✓ Complete Delivery</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  map: {
    flex: 1,
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingVertical: 12,
    maxHeight: '40%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
  bottomSheetExpanded: {
    maxHeight: '80%',
  },
  handleBar: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: '#ddd',
    borderRadius: 2,
  },
  sheetTitle: {
    fontSize: 16,
    fontWeight: '600',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  stopsList: {
    paddingHorizontal: 16,
  },
  stopCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#FFE66D',
  },
  stopCardCompleted: {
    backgroundColor: '#f0fff4',
    borderLeftColor: '#4ECDC4',
    opacity: 0.7,
  },
  stopHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  stopIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stopIcon: {
    fontSize: 20,
  },
  stopInfo: {
    flex: 1,
  },
  stopName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  stopType: {
    fontSize: 12,
    color: '#666',
  },
  completedCheck: {
    fontSize: 20,
    color: '#4ECDC4',
  },
  stopButton: {
    backgroundColor: '#FFE66D',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  stopButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  completeButton: {
    backgroundColor: '#4ECDC4',
    marginHorizontal: 16,
    marginVertical: 12,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  completeButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});
