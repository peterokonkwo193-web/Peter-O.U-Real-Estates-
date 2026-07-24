"use client";

import * as React from "react";

interface CompareContextValue {
  compareIds: string[];
  isComparing: (id: string) => boolean;
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  maxReached: boolean;
}

const CompareContext = React.createContext<CompareContextValue | null>(null);
const STORAGE_KEY = "pou-re-compare";
const MAX_COMPARE = 4;

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [compareIds, setCompareIds] = React.useState<string[]>([]);
  const hydrated = React.useRef(false);

  React.useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) setCompareIds(JSON.parse(stored));
    } catch {
      // ignore corrupted storage
    }
    hydrated.current = true;
  }, []);

  React.useEffect(() => {
    if (!hydrated.current) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(compareIds));
  }, [compareIds]);

  const toggleCompare = React.useCallback((id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((c) => c !== id);
      if (prev.length >= MAX_COMPARE) return prev;
      return [...prev, id];
    });
  }, []);

  const isComparing = React.useCallback((id: string) => compareIds.includes(id), [compareIds]);
  const clearCompare = React.useCallback(() => setCompareIds([]), []);

  return (
    <CompareContext.Provider
      value={{
        compareIds,
        isComparing,
        toggleCompare,
        clearCompare,
        maxReached: compareIds.length >= MAX_COMPARE,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = React.useContext(CompareContext);
  if (!ctx) throw new Error("useCompare must be used within CompareProvider");
  return ctx;
}
