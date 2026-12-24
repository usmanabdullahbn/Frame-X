import { useState, useEffect, useCallback } from 'react';
import { QuoteContext } from './useQuote';

const STORAGE_KEY = 'framex_quote_list_v1';

export function QuoteProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota issues
    }
  }, [items]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const addItem = useCallback((item, { open = false } = {}) => {
    setItems((prev) => [
      ...prev,
      {
        ...item,
        uid: `${item.productId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      },
    ]);
    setToast(`Added "${item.productName}" to Quote List`);
    if (open) setIsDrawerOpen(true);
  }, []);

  const removeItem = useCallback((uid) => {
    setItems((prev) => prev.filter((i) => i.uid !== uid));
  }, []);

  const clearItems = useCallback(() => {
    setItems([]);
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  return (
    <QuoteContext.Provider
      value={{
        items,
        count: items.length,
        isDrawerOpen,
        toast,
        addItem,
        removeItem,
        clearItems,
        openDrawer,
        closeDrawer,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}
