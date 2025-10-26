import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function MapScreen() {
  const [mapType, setMapType] = useState('standard');

  // Eventos de ejemplo
  const events = [
    {
      id: 1,
      title: 'Viaje a la Sierra',
      latitude: '20.6967°N',
      longitude: '103.3575°W',
      type: 'event',
      participants: 15,
    },
    {
      id: 2,
      title: 'Rodada Nocturna',
      latitude: '20.6567°N',
      longitude: '103.3375°W',
      type: 'event',
      participants: 8,
    },
  ];

  // Usuarios cercanos de ejemplo
  const nearbyUsers = [
    {
      id: 3,
      name: 'Pedro',
      latitude: '20.6867°N',
      longitude: '103.3475°W',
      type: 'user',
    },
    {
      id: 4,
      name: 'María',
      latitude: '20.6667°N',
      longitude: '103.3475°W',
      type: 'user',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🗺️ Mapa Interactivo</Text>
        <Text style={styles.headerSubtitle}>Ubicaciones de eventos y usuarios</Text>
      </View>

      {/* Controles superiores */}
      <View style={styles.controls}>
        <TouchableOpacity
          style={styles.controlButton}
          onPress={() => setMapType(mapType === 'standard' ? 'satellite' : 'standard')}
        >
          <Ionicons name="map" size={20} color="#333" />
          <Text style={styles.controlText}>
            {mapType === 'standard' ? 'Vista Satélite' : 'Vista Estándar'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Área de mapa simulado */}
      <View style={styles.mapContainer}>
        <View style={styles.mapContent}>
          <Text style={styles.mapText}>🗺️ Mapa</Text>
          <Text style={styles.mapSubtext}>Los mapas interactivos estarán disponibles próximamente</Text>
        </View>

        {/* Simulación de marcadores */}
        <View style={styles.markersContainer}>
          {events.map((event) => (
            <View key={event.id} style={styles.markerSimulation}>
              <View style={styles.eventMarker}>
                <Ionicons name="calendar" size={20} color="#FF6B35" />
              </View>
              <View style={styles.markerInfo}>
                <Text style={styles.markerTitle}>{event.title}</Text>
                <Text style={styles.markerCoords}>
                  {event.latitude}, {event.longitude}
                </Text>
              </View>
            </View>
          ))}

          {nearbyUsers.map((user) => (
            <View key={user.id} style={styles.markerSimulation}>
              <View style={styles.userMarker}>
                <Ionicons name="person" size={20} color="#4CAF50" />
              </View>
              <View style={styles.markerInfo}>
                <Text style={styles.markerTitle}>{user.name}</Text>
                <Text style={styles.markerCoords}>
                  {user.latitude}, {user.longitude}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Leyenda */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <Ionicons name="calendar" size={20} color="#FF6B35" />
          <Text style={styles.legendText}>Eventos</Text>
        </View>
        <View style={styles.legendItem}>
          <Ionicons name="person" size={20} color="#4CAF50" />
          <Text style={styles.legendText}>Usuarios</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  controls: {
    backgroundColor: '#fff',
    padding: 15,
    marginTop: 10,
  },
  controlButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
  },
  controlText: {
    marginLeft: 10,
    fontSize: 14,
    color: '#333',
  },
  mapContainer: {
    height: 300,
    margin: 15,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
  },
  mapContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e3f2fd',
  },
  mapText: {
    fontSize: 48,
  },
  mapSubtext: {
    fontSize: 14,
    color: '#666',
    marginTop: 10,
    textAlign: 'center',
  },
  markersContainer: {
    padding: 15,
    backgroundColor: '#fff',
  },
  markerSimulation: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
  },
  eventMarker: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FF6B35',
  },
  userMarker: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  markerInfo: {
    marginLeft: 12,
  },
  markerTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  markerCoords: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  legend: {
    backgroundColor: '#fff',
    margin: 15,
    marginTop: 0,
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#333',
  },
});
