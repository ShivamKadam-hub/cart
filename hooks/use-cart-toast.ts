import { useCallback, useEffect, useRef, useState } from "react";
import { Animated } from "react-native";

export interface CartToastState {
  message: string;
  actionLabel?: string;
}

export function useCartToast(autoHideMs = 2200) {
  const [toast, setToast] = useState<CartToastState | null>(null);
  const toastAnim = useRef(new Animated.Value(0)).current;
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hideToast = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    Animated.timing(toastAnim, {
      toValue: 0,
      duration: 220,
      useNativeDriver: true,
    }).start(() => setToast(null));
  }, [toastAnim]);

  const showToast = useCallback(
    (message: string, actionLabel = "VIEW CART") => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      setToast({ message, actionLabel });
      toastAnim.setValue(0);

      Animated.spring(toastAnim, {
        toValue: 1,
        friction: 8,
        tension: 64,
        useNativeDriver: true,
      }).start();

      timeoutRef.current = setTimeout(() => {
        hideToast();
      }, autoHideMs);
    },
    [autoHideMs, hideToast, toastAnim]
  );

  useEffect(
    () => () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    },
    []
  );

  return {
    toast,
    toastAnim,
    showToast,
    hideToast,
  };
}
