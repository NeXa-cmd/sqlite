import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { initDB, getNotes, addNote, deleteNote } from './database';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');
  
  useEffect(() => {
    (async () => {
      await initDB();
      const data = await getNotes();
      setNotes(data);
    })();
  }, []);
  
  const handleAdd = async () => {
    if (text.length > 0) {
      await addNote(text);
      const data = await getNotes();
      setNotes(data);
      setText('');
    }
  };
  
  const handleDelete = async (id) => {
    await deleteNote(id);
    const data = await getNotes();
    setNotes(data);
  };
  
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>✨ Ma Liste de Tâches</Text>
        <Text style={styles.subtitle}>Restez organisé facilement</Text>
      </View>
      
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Écrivez votre note ici..."
          value={text}
          onChangeText={setText}
          style={styles.input}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
          <Text style={styles.addButtonText}>+ Ajouter</Text>
        </TouchableOpacity>
      </View>
      
      <Text style={styles.listTitle}>Mes notes ({notes.length})</Text>
      
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.noteItem}
            onPress={() => handleDelete(item.id)}
          >
            <Text style={styles.noteText}>{item.text}</Text>
            <Text style={styles.deleteIcon}>🗑️</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Aucune note pour le moment 📝</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  header: {
    backgroundColor: '#6366f1',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#e0e7ff',
    textAlign: 'center',
    marginTop: 5,
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#6366f1',
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: '#6366f1',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  noteItem: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#6366f1',
  },
  noteText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  deleteIcon: {
    fontSize: 20,
    marginLeft: 10,
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    fontSize: 16,
    marginTop: 30,
  },
});
