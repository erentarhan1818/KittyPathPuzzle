import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';

import { deviceLanguage, type Language, translate, type TranslationKey } from '@/src/i18n';
import { TOTAL_LEVELS } from '@/src/game/level-generator';

const STORAGE_KEY = '@kitty-path/state-v1';

export type GameSettings = {
  sound: boolean;
  music: boolean;
  vibration: boolean;
  language: Language;
};

export type GameState = {
  coins: number;
  unlockedLevel: number;
  completed: Record<number, number>;
  completionCount: number;
  dailyRewardDate?: string;
  settings: GameSettings;
};

const defaultState: GameState = {
  coins: 250,
  unlockedLevel: 1,
  completed: {},
  completionCount: 0,
  settings: { sound: true, music: true, vibration: true, language: deviceLanguage },
};

type GameContextValue = {
  state: GameState;
  hydrated: boolean;
  t: (key: TranslationKey) => string;
  completeLevel: (level: number, stars: number, reward: number) => Promise<void>;
  spendCoins: (amount: number) => boolean;
  addCoins: (amount: number) => void;
  claimDailyReward: () => boolean;
  updateSettings: (settings: Partial<GameSettings>) => void;
  resetSettings: () => void;
};

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: React.PropsWithChildren) {
  const [state, setState] = useState(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((value) => {
        if (!value) return;
        const saved = JSON.parse(value) as Partial<GameState>;
        setState({
          ...defaultState,
          ...saved,
          settings: { ...defaultState.settings, ...saved.settings },
          completed: saved.completed ?? {},
        });
      })
      .catch(() => undefined)
      .finally(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => undefined);
  }, [hydrated, state]);

  const completeLevel = useCallback(async (level: number, stars: number, reward: number) => {
    setState((current) => ({
      ...current,
      coins: current.coins + reward,
      unlockedLevel: Math.min(TOTAL_LEVELS, Math.max(current.unlockedLevel, level + 1)),
      completionCount: current.completionCount + 1,
      completed: { ...current.completed, [level]: Math.max(current.completed[level] ?? 0, stars) },
    }));
  }, []);

  const spendCoins = useCallback((amount: number) => {
    let success = false;
    setState((current) => {
      if (current.coins < amount) return current;
      success = true;
      return { ...current, coins: current.coins - amount };
    });
    return success;
  }, []);

  const addCoins = useCallback((amount: number) => {
    setState((current) => ({ ...current, coins: current.coins + amount }));
  }, []);

  const claimDailyReward = useCallback(() => {
    const today = new Date().toISOString().slice(0, 10);
    let claimed = false;
    setState((current) => {
      if (current.dailyRewardDate === today) return current;
      claimed = true;
      return { ...current, coins: current.coins + 50, dailyRewardDate: today };
    });
    return claimed;
  }, []);

  const updateSettings = useCallback((settings: Partial<GameSettings>) => {
    setState((current) => ({ ...current, settings: { ...current.settings, ...settings } }));
  }, []);

  const resetSettings = useCallback(() => {
    setState((current) => ({ ...current, settings: { ...defaultState.settings, language: current.settings.language } }));
  }, []);

  const value = useMemo<GameContextValue>(() => ({
    state,
    hydrated,
    t: (key) => translate(state.settings.language, key),
    completeLevel,
    spendCoins,
    addCoins,
    claimDailyReward,
    updateSettings,
    resetSettings,
  }), [addCoins, claimDailyReward, completeLevel, hydrated, resetSettings, spendCoins, state, updateSettings]);

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const value = React.use(GameContext);
  if (!value) throw new Error('useGame must be used within GameProvider');
  return value;
}
