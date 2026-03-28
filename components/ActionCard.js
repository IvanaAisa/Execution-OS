import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';
import { monoFont } from '../styles';

export default function ActionCard({ action, onStart }) {
  const fadeIn = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeIn, {
      toValue: 1,
      duration: 350,
      useNativeDriver: true,
    }).start();
  }, [fadeIn, action]);

  return (
    <Animated.View style={[styles.card, { opacity: fadeIn }]}> 
      <Text style={styles.label}>NEXT ACTION</Text>
      <Text style={styles.actionText}>{action}</Text>
      <Pressable style={styles.button} onPress={onStart}>
        <Text style={styles.buttonText}>START</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#203348',
    borderRadius: 12,
    padding: 16,
    backgroundColor: '#0F2439',
    gap: 14,
  },
  label: {
    color: '#7D8FA2',
    fontSize: 12,
    letterSpacing: 1.2,
    fontFamily: monoFont,
  },
  actionText: {
    color: '#E6EDF5',
    fontSize: 20,
    lineHeight: 28,
    fontFamily: monoFont,
  },
  button: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#3A5878',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  buttonText: {
    color: '#E6EDF5',
    fontSize: 14,
    letterSpacing: 1,
    fontFamily: monoFont,
  },
});
