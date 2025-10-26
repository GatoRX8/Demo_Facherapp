import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function EventsScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');

  const events = [
    {
      id: 1,
      title: 'Viaje a la Sierra',
      date: '30 Oct 2024',
      time: '8:00 AM',
      location: 'Sierra Gorda',
      participants: 15,
      type: 'Viaje',
      open: true,
    },
    {
      id: 2,
      title: 'Rodada Nocturna',
      date: '2 Nov 2024',
      time: '7:00 PM',
      location: 'Centro Histórico',
      participants: 8,
      type: 'Rodada',
      open: true,
    },
    {
      id: 3,
      title: 'Taller de Mantenimiento',
      date: '5 Nov 2024',
      time: '10:00 AM',
      location: 'Taller Central',
      participants: 20,
      type: 'Taller',
      open: false,
    },
  ];

  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#666" />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar eventos..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <FlatList
        data={filteredEvents}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.eventCard}
            onPress={() => navigation.navigate('EventDetail', { event: item })}
          >
            <View style={styles.eventHeader}>
              <View style={styles.eventType}>
                <Text style={styles.eventTypeText}>{item.type}</Text>
              </View>
              <View style={[styles.badge, !item.open && styles.badgeClosed]}>
                <Text style={styles.badgeText}>{item.open ? 'Abierto' : 'Cerrado'}</Text>
              </View>
            </View>
            <Text style={styles.eventTitle}>{item.title}</Text>
            <View style={styles.eventInfo}>
              <Text style={styles.eventInfoText}>
                <Ionicons name="calendar" size={14} /> {item.date} a las {item.time}
              </Text>
              <Text style={styles.eventInfoText}>
                <Ionicons name="location" size={14} /> {item.location}
              </Text>
              <Text style={styles.eventInfoText}>
                <Ionicons name="people" size={14} /> {item.participants} participantes
              </Text>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContent}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CreateEvent')}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 15,
    paddingHorizontal: 15,
    borderRadius: 10,
    height: 45,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  listContent: {
    padding: 15,
  },
  eventCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  eventType: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 5,
  },
  eventTypeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  badge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 5,
  },
  badgeClosed: {
    backgroundColor: '#F44336',
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  eventInfo: {
    marginTop: 5,
  },
  eventInfoText: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: '#FF6B35',
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
});
