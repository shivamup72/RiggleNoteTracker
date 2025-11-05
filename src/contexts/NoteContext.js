import React, { createContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
const NoteContext = createContext();

const noteReducer = (state, action) => {
  switch (action.type) {
    case 'SET_NOTES':
      return action.payload;
    case 'ADD_NOTE':
      return [...state, action.payload];
    case 'EDIT_NOTE':
      return state.map(note =>
        note.id === action.payload.id ? action.payload : note,
      );
    case 'DELETE_NOTE':
      return state.filter(note => note.id !== action.payload);
    default:
      return state;
  }
};

export const NoteProvider = ({ children }) => {
  const [notes, dispatch] = useReducer(noteReducer, []);

  useEffect(() => {
    const loadNotes = async () => {
      try {
        const storedNotes = await AsyncStorage.getItem('notes');
        if (storedNotes) {
          dispatch({ type: 'SET_NOTES', payload: JSON.parse(storedNotes) });
        }
      } catch (error) {
        console.error('Failed to load notes from storage:', error);
      }
    };

    loadNotes();
  }, []);

  useEffect(() => {
    const saveNotes = async () => {
      try {
        await AsyncStorage.setItem('notes', JSON.stringify(notes));
      } catch (error) {
        console.error('Failed to save notes to storage:', error);
      }
    };

    saveNotes();
  }, [notes]);

  const addNote = note => {
    dispatch({ type: 'ADD_NOTE', payload: note });
  };

  const editNote = note => {
    dispatch({ type: 'EDIT_NOTE', payload: note });
  };

  const deleteNote = id => {
    dispatch({ type: 'DELETE_NOTE', payload: id });
  };

  return (
    <NoteContext.Provider value={{ notes, addNote, editNote, deleteNote }}>
      {children}
    </NoteContext.Provider>
  );
};

export default NoteContext;
