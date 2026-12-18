import React, { useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { AppContext } from './AppContext';

const BOOKS = [
  { id: '1', title: 'Noli Me Tangere', author: 'José Rizal' },
  { id: '2', title: 'El Filibusterismo', author: 'José Rizal' },
  { id: '3', title: 'The Alchemist', author: 'Paulo Coelho' },
  { id: '4', title: 'Atomic Habits', author: 'James Clear' },
  { id: '5', title: 'Dune', author: 'Frank Herbert' },
];

export default function LibraryTab() {
  const { userName, addBook, status, message, clearError } = useContext(AppContext);

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>Hello, {userName}! 📚</Text>
      <Text style={styles.subtitle}>Pick a book to add to your list</Text>

      {status === 'saving' && <Text style={styles.saving}>Saving...</Text>}
      {status === 'error' && (
        <TouchableOpacity onPress={clearError}>
          <Text style={styles.error}>{message} (tap to dismiss)</Text>
        </TouchableOpacity>
      )}

      <FlatList
        data={BOOKS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.author}>{item.author}</Text>
            </View>
            <TouchableOpacity
              style={[styles.button, status === 'saving' && styles.buttonDisabled]}
              disabled={status === 'saving'}
              onPress={() => addBook(item)}
            >
              <Text style={styles.buttonText}>Add</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 56, backgroundColor: '#f7f4ef' },
  greeting: { fontSize: 26, fontWeight: 'bold' },
  subtitle: { color: '#666', marginBottom: 12 },
  saving: { color: '#b36b00', fontWeight: '600', marginBottom: 8 },
  error: { color: '#c0392b', fontWeight: '600', marginBottom: 8 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
  },
  title: { fontSize: 16, fontWeight: '600' },
  author: { color: '#777' },
  button: { backgroundColor: '#2e7d32', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  buttonDisabled: { backgroundColor: '#9bbf9d' },
  buttonText: { color: '#fff', fontWeight: '600' },
});