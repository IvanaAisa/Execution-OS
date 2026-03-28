import React, { useEffect, useMemo, useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import MainScreen from './screens/MainScreen';
import SessionScreen from './screens/SessionScreen';
import { monoFont } from './styles';
import {
  buildTaskFromInput,
  completeTask,
  initialState,
  loadState,
  saveState,
} from './logic/taskEngine';

const TIMER_SECONDS = 180;

export default function App() {
  const [state, setState] = useState(initialState);
  const [screen, setScreen] = useState('main');
  const [feedback, setFeedback] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(TIMER_SECONDS);

  useEffect(() => {
    loadState().then(setState);
  }, []);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    if (screen !== 'session') return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [screen]);

  const ui = useMemo(() => {
    if (screen === 'session') {
      return (
        <SessionScreen
          task={state.currentTask}
          secondsLeft={secondsLeft}
          onComplete={() => {
            const next = completeTask(state);
            setState(next);
            setFeedback(`✔ completed\n+1 vote to ${next.identity}`);
            setScreen('main');
            setSecondsLeft(TIMER_SECONDS);
          }}
          onSkip={() => {
            setFeedback('skipped. keep moving.');
            setScreen('main');
            setSecondsLeft(TIMER_SECONDS);
          }}
        />
      );
    }

    return (
      <MainScreen
        input={state.input}
        identity={state.identity}
        votes={state.votes}
        nextAction={state.currentTask}
        onChangeInput={(text) => {
          setState((prev) => ({ ...prev, input: text }));
        }}
        onGenerateAction={() => {
          const parsed = buildTaskFromInput(state.input);
          setState((prev) => ({
            ...prev,
            identity: parsed.identity,
            currentTask: parsed.nextAction,
          }));
          setFeedback('action updated. execute now.');
        }}
        onStart={() => {
          setFeedback('');
          setScreen('session');
          setSecondsLeft(TIMER_SECONDS);
        }}
      />
    );
  }, [screen, secondsLeft, state]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={styles.root}>{ui}</View>
      {feedback ? <Text style={styles.feedback}>{feedback}</Text> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#0B1A2B',
  },
  root: {
    flex: 1,
    backgroundColor: '#0B1A2B',
  },
  feedback: {
    color: '#8DF5B6',
    marginHorizontal: 20,
    marginBottom: 18,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: monoFont,
  },
});
