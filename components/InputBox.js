import React from 'react';
import { TextInput, StyleSheet, View } from 'react-native';
import { monoFont } from '../styles';

export default function InputBox({ value, onChangeText, onSubmit }) {
  return (
    <View style={styles.wrap}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="> write anything..."
        placeholderTextColor="#6E7A87"
        style={styles.input}
        multiline
        onSubmitEditing={onSubmit}
        blurOnSubmit
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: 18,
  },
  input: {
    minHeight: 92,
    borderWidth: 1,
    borderColor: '#203348',
    borderRadius: 12,
    color: '#E6EDF5',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 22,
    lineHeight: 30,
    fontFamily: monoFont,
    backgroundColor: '#0F2439',
  },
});
