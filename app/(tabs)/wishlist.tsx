import React from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { CartToast } from "@/components/cart-toast";
import { MainNav } from "@/components/main-nav";
import { useCart } from "@/context/CartContext";
import { useCartToast } from "@/hooks/use-cart-toast";

const COLORS = {
  bg: "#F6F5F1",
  white: "#FFFFFF",
  gold: "#AF9461",
  goldSoft: "rgba(175,148,97,0.12)",
  black: "#161616",
  textSecondary: "#7B7B75",
  border: "rgba(0,0,0,0.06)",
};

export default function WishlistScreen() {
  const router = useRouter();
  const { savedItems, moveToCart, removeSavedItem } = useCart();
  const { toast, toastAnim, showToast } = useCartToast();

  const handleMoveToCart = (id: number, name: string) => {
    moveToCart(id);
    showToast(`${name} added to cart`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Wishlist</Text>
          <Text style={styles.subtitle}>Saved pieces ready for your cart.</Text>
        </View>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => router.push("/cart")}
          activeOpacity={0.82}>
          <Ionicons name="bag-outline" size={18} color={COLORS.black} />
        </TouchableOpacity>
      </View>

      {savedItems.length === 0 ? (
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <Ionicons name="heart-outline" size={34} color={COLORS.gold} />
          </View>
          <Text style={styles.emptyTitle}>Your wishlist is empty</Text>
          <Text style={styles.emptyCopy}>
            Save favorites from the cart or explore page and they will show up here.
          </Text>
          <TouchableOpacity
            style={styles.emptyButton}
            onPress={() => router.push("/explore")}
            activeOpacity={0.85}>
            <Text style={styles.emptyButtonText}>Explore now</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {savedItems.map((item) => (
            <View key={item.id} style={styles.card}>
              <Image source={{ uri: item.img }} style={styles.image} />
              <View style={styles.cardBody}>
                <Text style={styles.name}>{item.name}</Text>
                {item.description ? <Text style={styles.description}>{item.description}</Text> : null}
                <Text style={styles.price}>Rs {item.price.toLocaleString("en-IN")}</Text>
                <View style={styles.actions}>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => removeSavedItem(item.id)}
                    activeOpacity={0.82}>
                    <Text style={styles.removeButtonText}>Remove</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.cartButton}
                    onPress={() => handleMoveToCart(item.id, item.name)}
                    activeOpacity={0.85}>
                    <Ionicons name="bag-add-outline" size={14} color="white" />
                    <Text style={styles.cartButtonText}>Add to cart</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
          <View style={styles.bottomSpacer} />
        </ScrollView>
      )}

      <CartToast
        toast={toast}
        toastAnim={toastAnim}
        bottom={116}
        onPress={() => router.push("/cart")}
      />
      <MainNav activeRoute="wishlist" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.black,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 36,
    paddingBottom: 100,
  },
  emptyIcon: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: COLORS.goldSoft,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.black,
    marginBottom: 10,
  },
  emptyCopy: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textSecondary,
    textAlign: "center",
    marginBottom: 24,
  },
  emptyButton: {
    backgroundColor: COLORS.black,
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 16,
  },
  emptyButtonText: {
    color: "white",
    fontSize: 13,
    fontWeight: "800",
  },
  scrollContent: {
    paddingHorizontal: 24,
    gap: 16,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: "row",
    gap: 14,
  },
  image: {
    width: 116,
    height: 140,
    borderRadius: 18,
  },
  cardBody: {
    flex: 1,
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.black,
  },
  description: {
    marginTop: 8,
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.textSecondary,
  },
  price: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.black,
  },
  actions: {
    marginTop: 14,
    flexDirection: "row",
    gap: 10,
  },
  removeButton: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 12,
  },
  removeButtonText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.textSecondary,
  },
  cartButton: {
    flex: 1.2,
    borderRadius: 14,
    backgroundColor: COLORS.black,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 6,
    paddingVertical: 12,
  },
  cartButtonText: {
    color: "white",
    fontSize: 12,
    fontWeight: "800",
  },
  bottomSpacer: {
    height: 130,
  },
});
