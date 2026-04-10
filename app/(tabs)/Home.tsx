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
  card: "#ECE8E1",
  textSecondary: "#7B7B75",
  border: "rgba(0,0,0,0.06)",
};

const categories = [
  { label: "Sofa", route: "sofa", icon: "bed-outline" as const },
  { label: "Kitchen", route: "kitchen", icon: "restaurant-outline" as const },
  { label: "Decor", route: "decor", icon: "color-palette-outline" as const },
  { label: "Lighting", route: "lighting", icon: "bulb-outline" as const },
  { label: "Outdoor", route: "outdoor", icon: "leaf-outline" as const },
];

const arrivals = [
  {
    id: 201,
    name: "Minimal Chair",
    price: 7999,
    displayPrice: "Rs 7,999",
    img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=400",
    description: "Solid oak frame with a woven seat.",
  },
  {
    id: 202,
    name: "Ceramic Vase",
    price: 2499,
    displayPrice: "Rs 2,499",
    img: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?q=80&w=400",
    description: "Hand-finished stoneware in an ivory glaze.",
  },
  {
    id: 203,
    name: "Pendant Light",
    price: 5299,
    displayPrice: "Rs 5,299",
    img: "https://images.unsplash.com/photo-1543055868-96bbbf829d67?q=80&w=400",
    description: "Brass pendant with a warm linen cord.",
  },
  {
    id: 204,
    name: "Oak Table",
    price: 12499,
    displayPrice: "Rs 12,499",
    img: "https://images.unsplash.com/photo-1530018607912-eff2df114f11?q=80&w=400",
    description: "A dining table sized for everyday hosting.",
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const { addToCart, totalItemCount } = useCart();
  const { toast, toastAnim, showToast } = useCartToast();

  const handleAddToCart = (item: (typeof arrivals)[number]) => {
    addToCart({
      id: item.id,
      name: item.name,
      description: item.description,
      price: item.price,
      img: item.img,
    });
    showToast(`${item.name} added to cart`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>W. SONOMA</Text>
          <Text style={styles.kicker}>Curated for your home</Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.headerIcon}
            onPress={() => router.push("/profile")}
            activeOpacity={0.82}>
            <Ionicons name="person-outline" size={18} color={COLORS.black} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerIcon}
            onPress={() => router.push("/cart")}
            activeOpacity={0.82}>
            <Ionicons name="bag-outline" size={18} color={COLORS.black} />
            {totalItemCount > 0 ? (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>
                  {totalItemCount > 9 ? "9+" : totalItemCount}
                </Text>
              </View>
            ) : null}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => router.push("/explore")}
          activeOpacity={0.82}>
          <Ionicons name="search-outline" size={16} color={COLORS.textSecondary} />
          <Text style={styles.searchText}>Search furniture, decor, and styling ideas</Text>
        </TouchableOpacity>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryRow}>
          {categories.map((item) => (
            <TouchableOpacity
              key={item.route}
              style={styles.categoryPill}
              onPress={() => router.push(`/category/${item.route}`)}
              activeOpacity={0.82}>
              <Ionicons name={item.icon} size={14} color={COLORS.gold} />
              <Text style={styles.categoryText}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.heroCard}
          onPress={() => router.push("/explore")}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=900",
            }}
            style={styles.heroImage}
          />
          <View style={styles.heroOverlay}>
            <Text style={styles.heroEyebrow}>Spring Collection 2026</Text>
            <Text style={styles.heroTitle}>Layered living with warm textures</Text>
            <Text style={styles.heroSubtitle}>
              Explore timeless seating, sculptural lighting, and elevated accents.
            </Text>
          </View>
        </TouchableOpacity>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>New arrivals</Text>
          <TouchableOpacity onPress={() => router.push("/explore")} activeOpacity={0.82}>
            <Text style={styles.sectionLink}>Explore all</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.cardsRow}>
          {arrivals.map((item) => (
            <View key={item.id} style={styles.productCard}>
              <Image source={{ uri: item.img }} style={styles.productImage} />
              <View style={styles.productBody}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productPrice}>{item.displayPrice}</Text>
              </View>
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => handleAddToCart(item)}
                activeOpacity={0.85}>
                <Ionicons name="add" size={18} color={COLORS.black} />
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>

        <View style={styles.featureGrid}>
          <TouchableOpacity
            style={styles.featureCard}
            onPress={() => router.push("/wishlist")}
            activeOpacity={0.86}>
            <Text style={styles.featureTitle}>Wishlist picks</Text>
            <Text style={styles.featureText}>Keep saved pieces together and move them to cart anytime.</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.featureCard, styles.featureCardDark]}
            onPress={() => router.push("/profile")}
            activeOpacity={0.86}>
            <Text style={[styles.featureTitle, styles.featureTitleDark]}>Profile</Text>
            <Text style={[styles.featureText, styles.featureTextDark]}>
              Sign in or create an account to keep your collection in sync.
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      <CartToast
        toast={toast}
        toastAnim={toastAnim}
        bottom={116}
        onPress={() => router.push("/cart")}
      />
      <MainNav activeRoute="Home" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 12,
  },
  logo: {
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 4,
    color: COLORS.black,
  },
  kicker: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  headerActions: {
    flexDirection: "row",
    gap: 12,
  },
  headerIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadge: {
    position: "absolute",
    top: 5,
    right: 4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.gold,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 3,
  },
  cartBadgeText: {
    fontSize: 9,
    fontWeight: "800",
    color: "white",
  },
  scrollContent: {
    paddingBottom: 40,
  },
  searchBar: {
    marginHorizontal: 24,
    marginBottom: 16,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 16,
    height: 50,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  searchText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  categoryRow: {
    paddingHorizontal: 24,
    gap: 10,
    paddingBottom: 10,
  },
  categoryPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.black,
  },
  heroCard: {
    marginHorizontal: 24,
    marginTop: 12,
    borderRadius: 28,
    overflow: "hidden",
    height: 360,
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "flex-end",
    padding: 24,
    backgroundColor: "rgba(0,0,0,0.18)",
  },
  heroEyebrow: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 10,
    textTransform: "uppercase",
  },
  heroTitle: {
    color: "white",
    fontSize: 30,
    fontWeight: "800",
    lineHeight: 36,
    marginBottom: 10,
  },
  heroSubtitle: {
    color: "rgba(255,255,255,0.88)",
    fontSize: 14,
    lineHeight: 20,
    maxWidth: 260,
  },
  sectionHeader: {
    marginTop: 28,
    marginBottom: 18,
    paddingHorizontal: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.black,
  },
  sectionLink: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.gold,
  },
  cardsRow: {
    paddingLeft: 24,
    paddingRight: 8,
    gap: 16,
  },
  productCard: {
    width: 208,
    backgroundColor: COLORS.white,
    borderRadius: 26,
    padding: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  productImage: {
    width: "100%",
    height: 230,
    borderRadius: 20,
  },
  productBody: {
    paddingHorizontal: 8,
    paddingTop: 14,
    paddingBottom: 20,
  },
  productName: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.black,
  },
  productPrice: {
    marginTop: 4,
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: "600",
  },
  addButton: {
    position: "absolute",
    bottom: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.goldSoft,
    justifyContent: "center",
    alignItems: "center",
  },
  featureGrid: {
    paddingHorizontal: 24,
    marginTop: 28,
    gap: 14,
  },
  featureCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  featureCardDark: {
    backgroundColor: COLORS.black,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.black,
    marginBottom: 8,
  },
  featureTitleDark: {
    color: "white",
  },
  featureText: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textSecondary,
  },
  featureTextDark: {
    color: "rgba(255,255,255,0.72)",
  },
  bottomSpacer: {
    height: 130,
  },
});
