import moment from 'moment';
import React, { useContext, useRef, useState } from 'react';
import { View, ImageBackground, StyleSheet, TextInput } from 'react-native';
import Button from '../components/common/Button';
import Header from '../components/common/Header';
import NoteContext from '../contexts/NoteContext';
import AppColors from '../utils/AppColors';
import {
  actions,
  RichEditor,
  RichToolbar,
} from 'react-native-pell-rich-editor';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
const HomeScreen = ({ route, navigation }) => {
  const { note } = route.params || {};
  const { addNote, editNote } = useContext(NoteContext);
  const RichText = useRef();
  const [title, setTitle] = useState(note ? note.title : '');
  const [content, setContent] = useState(note ? note.content : '');
  const [reminderDate, setReminderDate] = useState(
    note ? new Date(note.reminderDate) : new Date(),
  );

  const saveNote = () => {
    if (note) {
      editNote({
        ...note,
        title,
        content,
        timestamp: moment().format('YYYY-MM-DD HH:mm'),
        reminderDate: Date.now().toString(),
      });
    } else {
      addNote({
        id: Date.now().toString(),
        title,
        content,
        timestamp: moment().format('YYYY-MM-DD HH:mm'),
        reminderDate: Date.now().toString(),
      });
    }
    navigation.goBack();
  };

  const richTextHandle = text => {
    setContent(text);
  };
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1 }}>
      <ImageBackground
        style={{
          flex: 1,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        }}
        source={require('../assets/images/bg.png')}
      >
        <Header isBack={true} />
        <View
          style={{
            padding: 10,
            backgroundColor: AppColors.Disable_Input_Background,
            marginHorizontal: 10,
            borderRadius: 6,
            borderWidth: 1,
            borderColor: AppColors.Reskinning_Green,
            position: 'relative',
          }}
        >
          <View
            style={{
              backgroundColor: 'white',
              justifyContent: 'center',
              borderColor: AppColors.Reskinning_Green,
              borderWidth: 1,
              borderRadius: 4,
              padding: 6,
              marginBottom: 20,
            }}
          >
            <TextInput
              style={styles.title}
              placeholder="Title"
              value={title}
              onChangeText={setTitle}
            />
          </View>

          <RichToolbar
            editor={RichText}
            selectedIconTint={AppColors.Disable_Input_Background}
            iconTint={AppColors.Enable_Input_Background}
            actions={[
              actions.setBold,
              actions.setItalic,
              actions.insertBulletsList,
              actions.insertOrderedList,
              actions.insertLink,
              actions.removeFormat,
              actions.keyboard,
              actions.setStrikethrough,
              actions.setUnderline,
            ]}
            style={styles.richBar}
          />
          <RichEditor
            ref={RichText}
            onChange={richTextHandle}
            placeholder="Description here..."
            androidHardwareAccelerationDisabled={true}
            style={styles.richEditor}
            initialHeight={250}
            initialContentHTML={content}
          />
        </View>
        <View style={{ marginTop: 40 }}>
          <Button
            title={note ? 'Update' : 'Create'}
            onPress={() => saveNote()}
          />
        </View>
      </ImageBackground>
    </View>
  );
};
const styles = StyleSheet.create({
  btnWrapper: {
    backgroundColor: AppColors.Reskinning_Green,
    height: 44,
    width: 140,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    bottom: 40,
    position: 'relative',
    overflow: 'hidden',
  },
  topleft: {
    backgroundColor: AppColors.Disable_Input_Background,
    height: 25,
    width: 35,
    position: 'absolute',
    left: -24,
    top: -10,
    transform: [{ rotate: '-45deg' }],
  },
  bottomright: {
    backgroundColor: AppColors.Disable_Input_Background,
    height: 25,
    width: 35,
    position: 'absolute',
    right: -24,
    bottom: -10,
    transform: [{ rotate: '-45deg' }],
  },
  title: {
    fontSize: 14,
    padding: 0,
    color: '#000',
  },
  content: {
    fontSize: 16,
  },
  richBar: {
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: AppColors.Reskinning_Green,
  },
  richEditor: {
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: AppColors.Reskinning_Green,
  },
});
export default HomeScreen;
