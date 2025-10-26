import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ForumScreen() {
  const [newPost, setNewPost] = useState('');

  const posts = [
    {
      id: 1,
      author: 'Pedro González',
      time: 'hace 2 horas',
      title: 'Consejos para viajes largos',
      content: '¿Qué recomendaciones tienen para viajes de más de 500 km?',
      likes: 15,
      comments: 8,
    },
    {
      id: 2,
      author: 'María López',
      time: 'hace 5 horas',
      title: 'Mejor época para rodar en la Sierra',
      content: 'Estoy planeando una rodada por la Sierra Gorda, ¿cuándo es la mejor época del año?',
      likes: 23,
      comments: 12,
    },
    {
      id: 3,
      author: 'Carlos Martínez',
      time: 'hace 1 día',
      title: 'Equipo de seguridad esencial',
      content: 'Compartan qué equipo consideran esencial para las rodadas.',
      likes: 31,
      comments: 19,
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.createPost}>
          <TextInput
            style={styles.postInput}
            placeholder="¿Qué quieres compartir?"
            value={newPost}
            onChangeText={setNewPost}
            multiline
          />
          <TouchableOpacity style={styles.postButton}>
            <Ionicons name="send" size={20} color="#fff" />
            <Text style={styles.postButtonText}>Publicar</Text>
          </TouchableOpacity>
        </View>

        {posts.map((post) => (
          <View key={post.id} style={styles.postCard}>
            <View style={styles.postHeader}>
              <View style={styles.avatar}>
                <Ionicons name="person" size={30} color="#FF6B35" />
              </View>
              <View style={styles.postInfo}>
                <Text style={styles.author}>{post.author}</Text>
                <Text style={styles.time}>{post.time}</Text>
              </View>
            </View>

            <Text style={styles.postTitle}>{post.title}</Text>
            <Text style={styles.postContent}>{post.content}</Text>

            <View style={styles.postActions}>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="heart-outline" size={20} color="#666" />
                <Text style={styles.actionText}>{post.likes}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="chatbubble-outline" size={20} color="#666" />
                <Text style={styles.actionText}>{post.comments}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="share-social-outline" size={20} color="#666" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
  },
  createPost: {
    backgroundColor: '#fff',
    padding: 15,
    marginTop: 10,
    marginHorizontal: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  postInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    height: 80,
    textAlignVertical: 'top',
    marginBottom: 10,
  },
  postButton: {
    backgroundColor: '#FF6B35',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
  },
  postButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 8,
  },
  postCard: {
    backgroundColor: '#fff',
    padding: 15,
    margin: 10,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 2,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  postInfo: {
    flex: 1,
  },
  author: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  time: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  postTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  postContent: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
    marginBottom: 12,
  },
  postActions: {
    flexDirection: 'row',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  actionText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 6,
  },
});
