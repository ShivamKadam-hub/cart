import React from "react";
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

const COLORS = {
  gold: "#AF9461",
  textMuted: "rgba(255,255,255,0.62)",
};

type RouteKey = "Home" | "explore" | "wishlist" | "profile";

interface MainNavProps {
  activeRoute: RouteKey;
}

const NAV_ITEMS: Array<{
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  route: RouteKey;
}> = [
  { label: "Home", icon: "home-outline", route: "Home" },
  { label: "Explore", icon: "compass-outline", route: "explore" },
  { label: "Wishlist", icon: "heart-outline", route: "wishlist" },
  { label: "Profile", icon: "person-outline", route: "profile" },
];

export function MainNav({ activeRoute }: MainNavProps) {
  const router = useRouter();

  const navigate = (route: RouteKey) => {
    if (route === activeRoute) {
      return;
    }

    router.push(route === "Home" ? "/Home" : `/${route}`);
  };

  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      <BlurView intensity={100} tint="dark" style={styles.blur}>
        {NAV_ITEMS.map((item) => {
          const isActive = item.route === activeRoute;

          return (
            <TouchableOpacity
              key={item.route}
              style={styles.item}
              onPress={() => navigate(item.route)}
              activeOpacity={0.82}>
              <Ionicons
                name={item.icon}
                size={18}
                color={isActive ? COLORS.gold : COLORS.textMuted}
              />
              <Text style={[styles.label, isActive && styles.labelActive]}>{item.label}</Text>
            </TouchableOpacity>
          );
        })}
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 28,
    alignItems: "center",
  },
  blur: {
    width: width * 0.9,
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    borderRadius: 35,
    overflow: "hidden",
  },
  item: {
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    minWidth: 58,
  },
  label: {
    fontSize: 10,
    fontWeight: "700",
    color: COLORS.textMuted,
  },
  labelActive: {
    color: COLORS.gold,
  },
});
