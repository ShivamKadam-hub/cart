import React from "react";
import { Animated, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";

import type { CartToastState } from "@/hooks/use-cart-toast";

const COLORS = {
  gold: "#AF9461",
  success: "#2E7D32",
};

interface CartToastProps {
  toast: CartToastState | null;
  toastAnim: Animated.Value;
  bottom: number;
  onPress?: () => void;
}

export function CartToast({ toast, toastAnim, bottom, onPress }: CartToastProps) {
  if (!toast) {
    return null;
  }

  return (
    <Animated.View
      style={[
        styles.wrapper,
        {
          bottom,
          opacity: toastAnim,
          transform: [
            {
              translateY: toastAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [32, 0],
              }),
            },
            {
              scale: toastAnim.interpolate({
                inputRange: [0, 0.5, 1],
                outputRange: [0.96, 1.02, 1],
              }),
            },
          ],
        },
      ]}>
      <BlurView intensity={96} tint="dark" style={styles.blur}>
        <View style={styles.content}>
          <View style={styles.iconCircle}>
            <Ionicons name="checkmark" size={14} color="white" />
          </View>
          <Text style={styles.message}>{toast.message}</Text>
          {onPress ? (
            <TouchableOpacity style={styles.action} onPress={onPress} activeOpacity={0.8}>
              <Text style={styles.actionText}>{toast.actionLabel ?? "VIEW CART"}</Text>
              <Ionicons name="arrow-forward" size={12} color={COLORS.gold} />
            </TouchableOpacity>
          ) : null}
        </View>
      </BlurView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: 16,
    right: 16,
    zIndex: 300,
  },
  blur: {
    borderRadius: 20,
    overflow: "hidden",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  iconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.success,
    justifyContent: "center",
    alignItems: "center",
  },
  message: {
    flex: 1,
    color: "white",
    fontSize: 14,
    fontWeight: "700",
  },
  action: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  actionText: {
    color: COLORS.gold,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
  },
});
