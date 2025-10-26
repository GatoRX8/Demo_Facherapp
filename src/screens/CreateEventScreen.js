import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CreateEventScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [isPublic, setIsPublic] = useState(true);

  const handleCreate = () => {
    if (title && date && time && location) {
      Alert.alert('¡Éxito!', 'El evento ha sido creado correctamente');
      navigation.goBack();
    } else {
      Alert.alert('Error', 'Por favor completa todos los campos requeridos');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Título del Evento *</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej: Viaje a la Sierra"
            value={title}
            onChangeText={setTitle}
          />
        </View>

        <View style={styles.row}>
          <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
            <Text style={styles.label}>Fecha *</Text>
            <TextInput
              style={styles.input}
              placeholder="DD/MM/YYYY"
              value={date}
              onChangeText={setDate}
            />
          </View>

          <View style={[styles.inputGroup, { flex: 1, marginLeft: 10 }]}>
            <Text style={styles.label}>Hora *</Text>
            <TextInput
              style={styles.input}
              placeholder="8:00 AM"
              value={time}
              onChangeText={setTime}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Ubicación *</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej: Sierra Gorda, Qro"
            value={location}
            onChangeText={setLocation}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Descripción</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Describe tu evento..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
          />
        </View>

        <View style={styles.privacySection}>
          <Text style={styles.label}>Privacidad</Text>
          <TouchableOpacity
            style={styles.privacyOption}
            onPress={() => setIsPublic(true)}
          >
            <Ionicons
              name={isPublic ? 'radio-button-on' : 'radio-button-off'}
              size={24}
              color="#FF6B35"
            />
            <Text style={styles.privacyText}>Evento Público</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.privacyOption}
            onPress={() => setIsPublic(false)}
          >
            <Ionicons
              name={!isPublic ? 'radio-button-on' : 'radio-button-off'}
              size={24}
              color="#FF6B35"
            />
            <Text style={styles.privacyText}>Solo Invitados</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity style={styles.createButton} onPress={handleCreate}>
        <Text style={styles.createButtonText}>Crear Evento</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  form: {
    backgroundColor: '#fff',
    padding: 20,
    margin: 10,
    borderRadius: 10,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
  },
  privacySection: {
    marginTop: 10,
  },
  privacyOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  privacyText: {
    fontSize: 16,
    marginLeft: 10,
    color: '#333',
  },
  createButton: {
    backgroundColor: '#FF6B35',
    margin: 20,
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
  },
  createButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
