import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function EventDetailScreen({ route, navigation }) {
  const { event } = route.params || {
    title: 'Viaje a la Sierra',
    date: '30 Oct 2024',
    time: '8:00 AM',
    location: 'Sierra Gorda',
    participants: 15,
    description: 'Un viaje épico a través de las montañas para disfrutar de las mejores vistas y caminos.',
  };

  const [joined, setJoined] = useState(false);

  const handleJoin = () => {
    setJoined(!joined);
    Alert.alert(
      joined ? 'Abandonado' : 'Te has unido',
      joined ? 'Has abandonado este evento' : '¡Te has unido al evento!'
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{event.title || 'Evento'}</Text>
      </View>

      <View style={styles.infoSection}>
        <View style={styles.infoItem}>
          <Ionicons name="calendar-outline" size={24} color="#FF6B35" />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Fecha</Text>
            <Text style={styles.infoValue}>{event.date} - {event.time}</Text>
          </View>
        </View>

        <View style={styles.infoItem}>
          <Ionicons name="location-outline" size={24} color="#FF6B35" />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Ubicación</Text>
            <Text style={styles.infoValue}>{event.location}</Text>
          </View>
        </View>

        <View style={styles.infoItem}>
          <Ionicons name="people-outline" size={24} color="#FF6B35" />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Participantes</Text>
            <Text style={styles.infoValue}>{event.participants} personas</Text>
          </View>
        </View>
      </View>

      <View style={styles.descriptionSection}>
        <Text style={styles.sectionTitle}>Descripción</Text>
        <Text style={styles.description}>
          {event.description || 'Descripción del evento no disponible.'}
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.joinButton, joined && styles.joinedButton]}
        onPress={handleJoin}
      >
        <Text style={styles.joinButtonText}>
          {joined ? '✓ Unido al Evento' : 'Unirse al Evento'}
        </Text>
      </TouchableOpacity>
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  infoSection: {
    backgroundColor: '#fff',
    marginTop: 10,
    padding: 20,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  infoContent: {
    marginLeft: 15,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  descriptionSection: {
    backgroundColor: '#fff',
    marginTop: 10,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  joinButton: {
    backgroundColor: '#FF6B35',
    margin: 20,
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
  },
  joinedButton: {
    backgroundColor: '#4CAF50',
  },
  joinButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
