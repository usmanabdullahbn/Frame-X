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
  const [compareIds, setCompareIds] = useState([]);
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

  const updateQuantity = useCallback((uid, delta) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.uid !== uid) return item;
        const oldQty = Math.max(1, Number(item.quantity) || 1);
        const newQty = Math.max(1, oldQty + delta);
        const unitCost = (Number(item.estimatedTotal) || 0) / oldQty;
        return {
          ...item,
          quantity: newQty,
          estimatedTotal: unitCost * newQty,
        };
      })
    );
  }, []);

  const removeItem = useCallback((uid) => {
    setItems((prev) => prev.filter((i) => i.uid !== uid));
  }, []);

  const clearItems = useCallback(() => {
    setItems([]);
  }, []);

  const toggleCompare = useCallback((productId, productName) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) {
        setToast('You can compare up to 3 systems at once');
        return prev;
      }
      setToast(`Added "${productName}" to Compare`);
      return [...prev, productId];
    });
  }, []);

  const clearCompare = useCallback(() => setCompareIds([]), []);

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
        updateQuantity,
        removeItem,
        clearItems,
        openDrawer,
        closeDrawer,
        compareIds,
        toggleCompare,
        clearCompare,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}
