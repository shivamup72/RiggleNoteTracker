import React, { useContext, useEffect, useState } from 'react';
import {
  View,
  FlatList,
  ImageBackground,
  StyleSheet,
  TextInput,
  Text,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import Button from '../components/common/Button';
import Header from '../components/common/Header';
import NoteItem from '../components/NoteItem';
import NoteContext from '../contexts/NoteContext';
import AppColors from '../utils/AppColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const HomeScreen = ({ navigation }) => {
  const { notes, deleteNote, addNote } = useContext(NoteContext);
  const [search, setSearch] = useState('');
  const [filteredDataSource, setFilteredDataSource] = useState([]);
  const [syncing, setSyncing] = useState(false);
  const [syncError, setSyncError] = useState(null);

  const onPressDelete = item => {
    deleteNote(item.id);
  };

  const onSearch = text => {
    setSearch(text);
    if (text) {
      const newData = notes.filter(item => {
        const itemData = `${item.title.toUpperCase()} ${item.content.toUpperCase()}`;
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setFilteredDataSource(newData);
    } else {
      setFilteredDataSource(notes);
    }
  };

  const insets = useSafeAreaInsets();

  const syncTodos = async () => {
    setSyncError(null);
    setSyncing(true);
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/todos');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const todos = await res.json();
      const existingRemoteIds = new Set(
        notes
          .filter(n => typeof n.id === 'string' && n.id.startsWith('remote:'))
          .map(n => n.id),
      );

      const toAdd = todos.slice(0, 20).filter(t => {
        const rid = `remote:${t.id}`;
        return !existingRemoteIds.has(rid);
      });

      toAdd.forEach(t => {
        const note = {
          id: `remote:${t.id}`,
          title: t.title || 'Untitled',
          content: t.completed ? '<p>Completed</p>' : '<p>Not completed</p>',
          timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
          reminderDate: Date.now().toString(),
        };
        addNote(note);
      });
    } catch (err) {
      console.error('Sync failed', err);
      setSyncError(err.message || 'Sync failed');
    } finally {
      setSyncing(false);
    }
  };
  return (
    <View style={styles.safeAreaView}>
      <ImageBackground
        style={[
          styles.imageBackground,
          { paddingTop: insets.top, paddingBottom: insets.bottom },
        ]}
        source={require('../assets/images/bg.png')}
      >
        <Header title="NoteTracker" />
        <View style={styles.container}>
          <View style={styles.searchWrapper}>
            <TextInput
              style={styles.title}
              placeholder="Search here..."
              value={search}
              onChangeText={onSearch}
            />
          </View>
          <FlatList
            data={
              search
                ? filteredDataSource
                : notes.sort((a, b) => b.reminderDate - a.reminderDate)
            }
            keyExtractor={item => item.id.toString()}
            showsVerticalScrollIndicator={false}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            ListEmptyComponent={
              <View style={styles.emptyComponent}>
                <Text style={styles.emptyText}>
                  {search
                    ? 'No matching notes found! \nTry different keywords.'
                    : 'No Data Listed!'}
                </Text>
              </View>
            }
            renderItem={({ item }) => (
              <NoteItem
                note={item}
                onPress={() => navigation.navigate('Note', { note: item })}
                onPressDelete={() => onPressDelete(item)}
              />
            )}
          />
        </View>
        <View
          style={{ flexDirection: 'row', justifyContent: 'center', gap: 12 }}
        >
          <Button
            title={syncing ? 'Syncing...' : 'Sync Now'}
            onPress={() => syncTodos()}
          />
          <Button
            title="Add Note"
            onPress={() => navigation.navigate('Note')}
          />
        </View>
        {syncError ? (
          <View style={{ alignItems: 'center', marginTop: 8 }}>
            <Text style={{ color: 'red' }}>{syncError}</Text>
          </View>
        ) : null}
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
  },
  imageBackground: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 10,
    paddingBottom: 30,
  },
  title: {
    fontSize: 14,
    padding: 0,
    color: '#000',
  },
  searchWrapper: {
    backgroundColor: 'white',
    justifyContent: 'center',
    borderColor: AppColors.Reskinning_Green,
    borderWidth: 1,
    borderRadius: 4,
    padding: 6,
    marginBottom: 20,
  },
  separator: {
    margin: 8,
  },
  emptyComponent: {
    backgroundColor: AppColors.whiteTextColor,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  emptyText: {
    color: '#000',
    lineHeight: 22,
  },
});

export default HomeScreen;
