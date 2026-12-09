import React, { createContext, useContext, useState, useEffect } from 'react';

const HISTORY_STORAGE_KEY = 'sanketsetu_history_v1';

export const DISPLAY_PRESETS = {
  mobile: {
    id: 'mobile',
    label: 'Mobile Display',
    description: 'Compact portrait layout for smartphones and handheld assistive apps.',
    avatarScale: 0.78,
    textSize: 'sm',
    animationSpeed: 1.0,
    containerWidth: 'max-w-xs',
    badge: '375px · Compact',
  },
  tablet: {
    id: 'tablet',
    label: 'Tablet Display',
    description: 'Balanced two-column layout for kiosks, counters, and classroom tablets.',
    avatarScale: 1.0,
    textSize: 'base',
    animationSpeed: 1.0,
    containerWidth: 'max-w-lg',
    badge: '768px · Balanced',
  },
  public: {
    id: 'public',
    label: 'Public Information Screen',
    description: 'High-visibility large avatar and slowed signing for railway stations & airports.',
    avatarScale: 1.25,
    textSize: 'xl',
    animationSpeed: 0.85,
    containerWidth: 'max-w-2xl',
    badge: '1080p+ · High Visibility',
  },
};

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [activePage, setActivePage] = useState('dashboard');
  const [history, setHistory] = useState(() => {
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [adaptiveSettings, setAdaptiveSettings] = useState({
    mode: 'tablet',
    avatarScale: DISPLAY_PRESETS.tablet.avatarScale,
    textSize: DISPLAY_PRESETS.tablet.textSize,
    animationSpeed: DISPLAY_PRESETS.tablet.animationSpeed,
  });

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage errors
    }
  }, [history]);

  const addHistoryItem = ({ input, direction, output, status = 'Completed' }) => {
    const now = new Date();
    const formatted = now.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });

    const newItem = {
      id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      input,
      direction,
      output,
      timestamp: formatted,
      status,
      isDemo: false,
    };

    setHistory((prev) => [newItem, ...prev]);
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const selectDisplayMode = (mode) => {
    const preset = DISPLAY_PRESETS[mode] || DISPLAY_PRESETS.tablet;
    setAdaptiveSettings({
      mode: preset.id,
      avatarScale: preset.avatarScale,
      textSize: preset.textSize,
      animationSpeed: preset.animationSpeed,
    });
  };

  return (
    <AppContext.Provider
      value={{
        activePage,
        setActivePage,
        history,
        addHistoryItem,
        clearHistory,
        adaptiveSettings,
        setAdaptiveSettings,
        selectDisplayMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
