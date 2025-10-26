import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function RoutesScreen() {
  const routes = [
    {
      id: 1,
      name: 'Sierra Gorda',
      distance: '120 km',
      difficulty: 'Media',
      rating: 4.8,
      time: '3 horas',
    },
    {
      id: 2,
      name: 'Ruta del Vino',
      distance: '85 km',
      difficulty: 'Fácil',
      rating: 4.6,
      time: '2 horas',
    },
    {
      id: 3,
      name: 'Carretera Bernal',
      distance: '95 km',
      difficulty: 'Media',
      rating: 4.9,
      time: '2.5 horas',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Rutas Recomendadas</Text>
        <Text style={styles.headerSubtitle}>Descubre los mejores caminos para rodar</Text>
      </View>

      {routes.map((route) => (
        <TouchableOpacity key={route.id} style={styles.routeCard}>
          <View style={styles.routeHeader}>
            <View>
              <Text style={styles.routeName}>{route.name}</Text>
              <Text style={styles.routeDistance}>{route.distance}</Text>
            </View>
            <View style={styles.rating}>
              <Ionicons name="star" size={20} color="#FFC107" />
              <Text style={styles.ratingText}>{route.rating}</Text>
            </View>
          </View>

          <View style={styles.routeInfo}>
            <View style={styles.infoItem}>
              <Ionicons name="time-outline" size={16} color="#666" />
              <Text style={styles.infoText}>{route.time}</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="analytics-outline" size={16} color="#666" />
              <Text style={styles.infoText}>{route.difficulty}</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.viewButton}>
            <Text style={styles.viewButtonText}>Ver Ruta</Text>
            <Ionicons name="arrow-forward" size={20} color="#FF6B35" />
          </TouchableOpacity>
        </TouchableOpacity>
      ))}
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
  routeCard: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    elevation: 2,
  },
  routeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  routeName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  routeDistance: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 5,
  },
  routeInfo: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 5,
  },
  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderWidth: 2,
    borderColor: '#FF6B35',
    borderRadius: 8,
  },
  viewButtonText: {
    color: '#FF6B35',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
});
