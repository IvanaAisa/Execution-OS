import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import InputBox from '../components/InputBox';
import ActionCard from '../components/ActionCard';
import { monoFont } from '../styles';

export default function MainScreen({
  input,
  identity,
  votes,
  nextAction,
  onChangeInput,
  onGenerateAction,
  onStart,
}) {
  return (
    <View style={styles.container}>
      <InputBox value={input} onChangeText={onChangeInput} onSubmit={onGenerateAction} />

      <Pressable style={styles.runButton} onPress={onGenerateAction}>
        <Text style={styles.runButtonText}>GENERATE</Text>
      </Pressable>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>IDENTITY</Text>
        <Text style={styles.sectionValue}>{identity}</Text>
        <Text style={styles.muted}>votes: {votes}</Text>
      </View>

      <ActionCard action={nextAction} onStart={onStart} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 18,
  },
  runButton: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#3A5878',
    borderRadius: 10,
    paddingVertical: 9,
    paddingHorizontal: 14,
  },
  runButtonText: {
    color: '#9EC9FF',
    fontSize: 13,
    fontFamily: monoFont,
    letterSpacing: 1,
  },
  section: {
    borderWidth: 1,
    borderColor: '#203348',
    borderRadius: 12,
    backgroundColor: '#0F2439',
    padding: 16,
    gap: 10,
  },
  sectionLabel: {
    color: '#7D8FA2',
    fontSize: 12,
    letterSpacing: 1.2,
    fontFamily: monoFont,
  },
  sectionValue: {
    color: '#E6EDF5',
    fontSize: 26,
    fontFamily: monoFont,
  },
  muted: {
    color: '#90A2B6',
    fontSize: 14,
    fontFamily: monoFont,
  },
});
