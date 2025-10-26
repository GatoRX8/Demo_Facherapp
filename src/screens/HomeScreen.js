import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  const [panicActivated, setPanicActivated] = useState(false);

  const handlePanicButton = () => {
    if (!panicActivated) {
      Alert.alert(
        '⚠️ Alerta de Emergencia',
        '¿Estás seguro de que necesitas ayuda de emergencia?',
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Sí, necesito ayuda',
            onPress: () => {
              setPanicActivated(true);
              Alert.alert(
                '🚨 Alerta Enviada',
                'Tu ubicación ha sido compartida con los usuarios cercanos'
              );
              // Aquí iría la lógica para enviar la alerta
            },
          },
        ]
      );
    } else {
      setPanicActivated(false);
      Alert.alert('Alerta Cancelada', 'Has desactivado la alerta de emergencia');
    }
  };

  const upcomingEvents = [
    {
      id: 1,
      title: 'Viaje a la Sierra',
      date: '30 Oct 2024',
      participants: 15,
      location: 'Sierra Gorda',
    },
    {
      id: 2,
      title: 'Rodada Nocturna',
      date: '2 Nov 2024',
      participants: 8,
      location: 'Centro Histórico',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Welcome Section */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>¡Hola, Juan!</Text>
          <Text style={styles.subtitle}>Listo para rodar hoy?</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Ionicons name="person-circle-outline" size={40} color="#FF6B35" />
        </TouchableOpacity>
      </View>

      {/* Panic Button */}
      <View style={styles.panicContainer}>
        <Text style={styles.sectionTitle}>🆘 Botón de Pánico</Text>
        <TouchableOpacity
          style={[styles.panicButton, panicActivated && styles.panicButtonActive]}
          onPress={handlePanicButton}
        >
          <Ionicons
            name="alert-circle"
            size={60}
            color={panicActivated ? '#fff' : '#FF6B35'}
          />
          <Text style={[styles.panicText, panicActivated && styles.panicTextActive]}>
            {panicActivated ? 'ALERTA ACTIVADA' : 'EMERGENCIA'}
          </Text>
          <Text style={styles.panicSubtext}>
            {panicActivated
              ? 'Toca para desactivar'
              : 'Pide ayuda inmediata'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Upcoming Events */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Próximos Eventos</Text>
        {upcomingEvents.map((event) => (
          <TouchableOpacity
            key={event.id}
            style={styles.eventCard}
            onPress={() => navigation.navigate('EventDetail', { event })}
          >
            <View style={styles.eventIcon}>
              <Ionicons name="calendar" size={30} color="#FF6B35" />
            </View>
            <View style={styles.eventInfo}>
              <Text style={styles.eventTitle}>{event.title}</Text>
              <Text style={styles.eventMeta}>
                <Ionicons name="calendar-outline" size={14} color="#666" /> {event.date}
              </Text>
              <Text style={styles.eventMeta}>
                <Ionicons name="location-outline" size={14} color="#666" /> {event.location}
              </Text>
              <Text style={styles.eventMeta}>
                <Ionicons name="people-outline" size={14} color="#666" /> {event.participants}{' '}
                participantes
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#ccc" />
          </TouchableOpacity>
        ))}
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('CreateEvent')}
          >
            <Ionicons name="add-circle" size={40} color="#FF6B35" />
            <Text style={styles.actionText}>Crear Evento</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Map')}
          >
            <Ionicons name="map" size={40} color="#FF6B35" />
            <Text style={styles.actionText}>Ver Mapa</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="bicycle" size={40} color="#FF6B35" />
            <Text style={styles.actionText}>Talleres</Text>
          </TouchableOpacity>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  panicContainer: {
    padding: 20,
    backgroundColor: '#fff',
    marginTop: 10,
  },
  section: {
    padding: 20,
    backgroundColor: '#fff',
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  panicButton: {
    alignItems: 'center',
    padding: 30,
    borderWidth: 3,
    borderColor: '#FF6B35',
    borderRadius: 20,
    backgroundColor: '#fff',
  },
  panicButtonActive: {
    backgroundColor: '#FF6B35',
  },
  panicText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF6B35',
    marginTop: 10,
  },
  panicTextActive: {
    color: '#fff',
  },
  panicSubtext: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  eventIcon: {
    marginRight: 15,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  eventMeta: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    width: '30%',
  },
  actionText: {
    fontSize: 12,
    color: '#333',
    marginTop: 8,
    textAlign: 'center',
  },
});
