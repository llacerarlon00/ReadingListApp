import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { AppContext } from './AppContext';

export default function ReadingListTab() {
  const {
    userName,
    readingList,
    removeBook,
    toggleFinished,
    updateName,
    status,
    message,
    clearError,
  } = useContext(AppContext);
  const [nameInput, setNameInput] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{userName}'s Reading List</Text>

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Change your name"
          value={nameInput}
          onChangeText={setNameInput}
        />
        <TouchableOpacity
          style={styles.button}
          disabled={status === 'saving'}
          onPress={() => {
            updateName(nameInput);
            setNameInput('');
          }}
        >
          <Text style={styles.buttonText}>Save</Text>
        </TouchableOpacity>
      </View>

      {status === 'saving' && <Text style={styles.saving}>Saving...</Text>}
      {status === 'error' && (
        <TouchableOpacity onPress={clearError}>
          <Text style={styles.error}>{message} (tap to dismiss)</Text>
        </TouchableOpacity>
      )}

      {readingList.length === 0 ? (
        <Text style={styles.empty}>Your list is empty. Add books from the Library tab.</Text>
      ) : (
        <FlatList
          data={readingList}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.title, item.finished && styles.done]}>{item.title}</Text>
                <Text style={styles.author}>{item.author}</Text>
              </View>
              <TouchableOpacity onPress={() => toggleFinished(item.id)}>
                <Text style={styles.action}>{item.finished ? '↩ Undo' : '✔ Done'}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => removeBook(item.id)}>
                <Text style={[styles.action, { color: '#c0392b' }]}>🗑</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 56, backgroundColor: '#f7f4ef' },
  heading: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  row: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  input: { flex: 1, backgroundColor: '#fff', padding: 10, borderRadius: 8, borderWidth: 1, borderColor: '#ddd' },
  button: { backgroundColor: '#1565c0', paddingHorizontal: 16, justifyContent: 'center', borderRadius: 8 },
  buttonText: { color: '#fff', fontWeight: '600' },
  saving: { color: '#b36b00', fontWeight: '600', marginVertical: 8 },
  error: { color: '#c0392b', fontWeight: '600', marginVertical: 8 },
  empty: { color: '#777', marginTop: 24, textAlign: 'center' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    gap: 12,
  },
  title: { fontSize: 16, fontWeight: '600' },
  done: { textDecorationLine: 'line-through', color: '#999' },
  author: { color: '#777' },
  action: { fontWeight: '600', color: '#2e7d32' },
});