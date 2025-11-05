import { StyleSheet, ImageBackground } from 'react-native';
import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';

const App = () => {
  return (
    <ImageBackground
      style={styles.background}
      resizeMode="cover"
      source={require('./src/assets/images/bg.png')}
    >
      <AppNavigator />
    </ImageBackground>
  );
};

export default App;

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
});
