import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import AppColors from '../../utils/AppColors';
import { useNavigation } from '@react-navigation/native';

const Header = ({title, isBack, isRight}) => {
  const navigation = useNavigation()
  return (
    <View style={styles.headerWrapper}>
      {isBack ? <Text onPress={() => {navigation.goBack()}} style={{color: AppColors.text_color, fontSize: 16}}>Back</Text> : null}
      {title && <Text style={{color: AppColors.text_color, fontSize: 16}}>
        {title}
      </Text>}
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  headerWrapper: {
    height: 50,
    borderBottomWidth: 1,
    borderColor: AppColors.Disable_Input_Border_Color,
    justifyContent: 'center',
    paddingHorizontal: 15,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'space-between',
  },
});
