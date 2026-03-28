import AsyncStorage from '@react-native-async-storage/async-storage';
import { parseTask } from './taskParser';

const STORAGE_KEY = 'execution_os_state_v1';

const defaultState = {
  input: '',
  identity: 'developer',
  votes: 12,
  currentTask: 'open project (3 min)',
};

export async function loadState() {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return defaultState;
    }

    return {
      ...defaultState,
      ...JSON.parse(saved),
    };
  } catch {
    return defaultState;
  }
}

export async function saveState(state) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function buildTaskFromInput(input) {
  return parseTask(input);
}

export function completeTask(state) {
  return {
    ...state,
    votes: state.votes + 1,
  };
}

export const initialState = defaultState;
