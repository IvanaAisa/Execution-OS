import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { monoFont } from '../styles';

export default function SessionScreen({ task, secondsLeft, onComplete, onSkip }) {
  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return (
    <View style={styles.container}>
      <Text style={styles.label}>CURRENT TASK</Text>
      <Text style={styles.task}>{task}</Text>

      <Text style={styles.label}>COUNTDOWN</Text>
      <Text style={styles.timer}>{minutes}:{seconds}</Text>

      <View style={styles.buttonsRow}>
        <Pressable style={styles.completeButton} onPress={onComplete}>
          <Text style={styles.completeText}>COMPLETE</Text>
        </Pressable>
        <Pressable style={styles.skipButton} onPress={onSkip}>
          <Text style={styles.skipText}>SKIP</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 28,
    gap: 16,
  },
  label: {
    color: '#7D8FA2',
    fontSize: 12,
    letterSpacing: 1.2,
    fontFamily: monoFont,
  },
  task: {
    color: '#E6EDF5',
    fontSize: 26,
    lineHeight: 36,
    marginBottom: 6,
    fontFamily: monoFont,
  },
  timer: {
    color: '#9EC9FF',
    fontSize: 56,
    lineHeight: 64,
    marginBottom: 12,
    fontFamily: monoFont,
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  completeButton: {
    borderWidth: 1,
    borderColor: '#2C8459',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  completeText: {
    color: '#8DF5B6',
    fontSize: 14,
    letterSpacing: 1,
    fontFamily: monoFont,
  },
  skipButton: {
    borderWidth: 1,
    borderColor: '#3A5878',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  skipText: {
    color: '#AAC4DE',
    fontSize: 14,
    letterSpacing: 1,
    fontFamily: monoFont,
  },
});
