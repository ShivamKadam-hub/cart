import React, { useRef, useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Animated,
  StatusBar,
  Platform,
  TextInput,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useCart } from "../../context/CartContext";

const { width } = Dimensions.get("window");

/* ── Aligned with Cart/Home color system ── */
const COLORS = {
  bg: "#F6F5F1",
  surfaceWhite: "#FFFFFF",
  gold: "#AF9461",
  goldLight: "#D4BE8D",
  goldSubtle: "rgba(175,148,97,0.10)",
  black: "#000000",
  cardBg: "#F2F2F7",
  textSecondary: "#8E8E8E",
  glass: "rgba(255,255,255,0.65)",
  glassBorder: "rgba(255,255,255,0.5)",
  subtleBorder: "rgba(0,0,0,0.05)",
  success: "#2E7D32",
};

interface Product {
  id: number;
  name: string;
  price: string;
  numericPrice: number;
  img: string;
  label?: string;
  designer?: string;
}

interface CategoryConfig {
  title: string;
  subtitle: string;
  heroImg: string;
  products: Product[];
}

/* ── Category tab definitions ── */
const CATEGORY_KEYS = ["sofa", "kitchen", "decor", "lighting", "outdoor"] as const;
type CategoryKey = (typeof CATEGORY_KEYS)[number];

const CATEGORY_TAB_LABELS: Record<CategoryKey, string> = {
  sofa: "Sofas",
  kitchen: "Kitchen",
  decor: "Decor",
  lighting: "Lighting",
  outdoor: "Outdoor",
};

const CATEGORY_TAB_ICONS: Record<CategoryKey, keyof typeof Ionicons.glyphMap> = {
  sofa: "bed-outline",
  kitchen: "restaurant-outline",
  decor: "color-palette-outline",
  lighting: "bulb-outline",
  outdoor: "leaf-outline",
};

const CATEGORY_DATA: Record<CategoryKey, CategoryConfig> = {
  sofa: {
    title: "SOFAS & SEATING",
    subtitle: "Sink into premium comfort.",
    heroImg: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=800",
    products: [
      { id: 101, name: "The Cloud Sectional", price: "₹85,000", numericPrice: 85000, designer: "W. Sonoma Exclusives", img: "https://images.unsplash.com/photo-1568564321589-3e581d074f9b?q=80&w=400" },
      { id: 102, name: "Mid-Century Loveseat", price: "₹42,000", numericPrice: 42000, img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=400", label: "BESTSELLER" },
      { id: 103, name: "Linen Accent Chair", price: "₹21,500", numericPrice: 21500, img: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=400" },
      { id: 104, name: "Leather Ottoman", price: "₹15,000", numericPrice: 15000, img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=400" },
      { id: 105, name: "Velvet Daybed", price: "₹65,000", numericPrice: 65000, designer: "Studio Collection", img: "https://images.unsplash.com/photo-1583847268964-b28ce8f21158?q=80&w=400" },
      { id: 106, name: "Bouclé Lounge Chair", price: "₹38,000", numericPrice: 38000, img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=400", label: "LIMITED" },
    ],
  },
  kitchen: {
    title: "KITCHEN & DINING",
    subtitle: "Elevate your culinary space.",
    heroImg: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800",
    products: [
      { id: 107, name: "Oak Dining Table", price: "₹55,000", numericPrice: 55000, designer: "Hearth Series", img: "https://images.unsplash.com/photo-1530018607912-eff2df114f11?q=80&w=400", label: "BESTSELLER" },
      { id: 108, name: "Ceramic Plate Set", price: "₹4,500", numericPrice: 4500, img: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=400" },
      { id: 109, name: "Matte Black Silverware", price: "₹8,900", numericPrice: 8900, img: "https://images.unsplash.com/photo-1590455855018-2490b6a7b749?q=80&w=400" },
      { id: 110, name: "Wine Glass Duo", price: "₹3,200", numericPrice: 3200, img: "https://images.unsplash.com/photo-1585553616435-2dc0a54e271d?q=80&w=400" },
    ],
  },
  decor: {
    title: "HOME DECOR",
    subtitle: "Artful touches for every room.",
    heroImg: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800",
    products: [
      { id: 111, name: "Abstract Canvas", price: "₹18,000", numericPrice: 18000, designer: "Gallery Gallery", img: "https://images.unsplash.com/photo-1574182245530-967d9b3831af?q=80&w=400", label: "NEW" },
      { id: 112, name: "Rustic Vase", price: "₹3,500", numericPrice: 3500, img: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?q=80&w=400" },
      { id: 113, name: "Brass Motif Mirror", price: "₹12,400", numericPrice: 12400, img: "https://images.unsplash.com/photo-1618220179428-22790b46a011?q=80&w=400" },
      { id: 114, name: "Linen Throw Cushion", price: "₹2,100", numericPrice: 2100, img: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=400" },
    ],
  },
  lighting: {
    title: "LIGHTING",
    subtitle: "Illuminate with intention.",
    heroImg: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?q=80&w=800",
    products: [
      { id: 115, name: "Brass Floor Lamp", price: "₹16,500", numericPrice: 16500, img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=400" },
      { id: 116, name: "Glass Pendant", price: "₹8,200", numericPrice: 8200, designer: "Studio Collection", img: "https://images.unsplash.com/photo-1543055868-96bbbf829d67?q=80&w=400" },
      { id: 117, name: "Ceramic Table Lamp", price: "₹5,400", numericPrice: 5400, img: "https://images.unsplash.com/photo-1513506003901-1e6a229e9d15?q=80&w=400", label: "BESTSELLER" },
      { id: 118, name: "Geometric Chandelier", price: "₹28,000", numericPrice: 28000, img: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?q=80&w=400" },
    ],
  },
  outdoor: {
    title: "OUTDOOR LIVING",
    subtitle: "Your private al fresco retreat.",
    heroImg: "https://images.unsplash.com/photo-1605814262582-4520ce134e7f?q=80&w=800",
    products: [
      { id: 119, name: "Teak Lounger", price: "₹32,000", numericPrice: 32000, img: "https://images.unsplash.com/photo-1599696848652-f0fed23ac471?q=80&w=400", label: "LIMITED" },
      { id: 120, name: "Woven Patio Set", price: "₹1,15,000", numericPrice: 115000, designer: "Resort Series", img: "https://images.unsplash.com/photo-1536060316316-2466bda904f1?q=80&w=400" },
      { id: 121, name: "Outdoor Fire Pit", price: "₹45,000", numericPrice: 45000, img: "https://images.unsplash.com/photo-1505325859189-bc84931a78aa?q=80&w=400" },
      { id: 122, name: "Concrete Planter", price: "₹6,500", numericPrice: 6500, img: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=400", label: "BESTSELLER" },
    ],
  },
};

/* ── Trending / suggestion chips ── */
const TRENDING_SEARCHES = ["Sectional", "Oak", "Brass", "Ceramic", "Velvet", "Teak"];

/* ── Get all products across categories for cross-category search ── */
function getAllProducts(): (Product & { categoryKey: CategoryKey })[] {
  const all: (Product & { categoryKey: CategoryKey })[] = [];
  for (const key of CATEGORY_KEYS) {
    for (const p of CATEGORY_DATA[key].products) {
      all.push({ ...p, categoryKey: key });
    }
  }
  return all;
}

export default function CategoryScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams();
  const { addToCart, removeFromCart, isInCart, totalItemCount } = useCart();

  // Dynamic active category
  const initialId = typeof id === "string" && CATEGORY_DATA[id as CategoryKey] ? (id as CategoryKey) : "sofa";
  const [activeCategory, setActiveCategory] = useState<CategoryKey>(initialId);
  const category = CATEGORY_DATA[activeCategory];

  // Search
  const [searchText, setSearchText] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchFocusAnim = useRef(new Animated.Value(0)).current;
  const searchPulseAnim = useRef(new Animated.Value(1)).current;

  // Toast notification
  const [toast, setToast] = useState<{ message: string; type: "add" | "remove" } | null>(null);
  const toastAnim = useRef(new Animated.Value(0)).current;
  const toastTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scrollY = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const tabScrollRef = useRef<ScrollView>(null);
  const searchInputRef = useRef<TextInput>(null);
  const mainScrollRef = useRef<Animated.LegacyRef<ScrollView>>(null);

  // Animate search focus
  const handleSearchFocus = useCallback(() => {
    setIsSearchFocused(true);
    Animated.parallel([
      Animated.spring(searchFocusAnim, {
        toValue: 1,
        friction: 8,
        tension: 50,
        useNativeDriver: false,
      }),
      Animated.sequence([
        Animated.timing(searchPulseAnim, {
          toValue: 1.02,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.spring(searchPulseAnim, {
          toValue: 1,
          friction: 4,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [searchFocusAnim, searchPulseAnim]);

  const handleSearchBlur = useCallback(() => {
    if (!searchText.trim()) {
      setIsSearchFocused(false);
      Animated.timing(searchFocusAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }
  }, [searchText, searchFocusAnim]);

  const handleClearSearch = useCallback(() => {
    setSearchText("");
    setIsSearchFocused(false);
    searchInputRef.current?.blur();
    Animated.timing(searchFocusAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [searchFocusAnim]);

  const handleSuggestionTap = useCallback((text: string) => {
    setSearchText(text);
    searchInputRef.current?.blur();
  }, []);

  // Show toast notification
  const showToast = useCallback(
    (message: string, type: "add" | "remove") => {
      if (toastTimeout.current) clearTimeout(toastTimeout.current);
      setToast({ message, type });
      toastAnim.setValue(0);
      Animated.spring(toastAnim, {
        toValue: 1,
        friction: 8,
        tension: 60,
        useNativeDriver: true,
      }).start();
      toastTimeout.current = setTimeout(() => {
        Animated.timing(toastAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }).start(() => setToast(null));
      }, 2200);
    },
    [toastAnim]
  );

  // Handle add/remove items
  const handleToggleItem = useCallback(
    (item: Product) => {
      const inCart = isInCart(item.id);
      if (inCart) {
        removeFromCart(item.id);
        showToast(`${item.name} removed`, "remove");
      } else {
        addToCart({
          id: item.id,
          name: item.name,
          description: item.designer || "Premium collection piece",
          price: item.numericPrice,
          img: item.img,
          label: item.label,
        });
        showToast(`${item.name} added to bag`, "add");
      }
    },
    [isInCart, removeFromCart, addToCart, showToast]
  );

  // Animate products on category switch
  const switchCategory = useCallback(
    (key: CategoryKey) => {
      if (key === activeCategory) return;
      setSearchText("");
      setIsSearchFocused(false);
      searchFocusAnim.setValue(0);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 20,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setActiveCategory(key);
        slideAnim.setValue(-15);
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 280,
            useNativeDriver: true,
          }),
          Animated.spring(slideAnim, {
            toValue: 0,
            friction: 8,
            tension: 60,
            useNativeDriver: true,
          }),
        ]).start();
      });
    },
    [activeCategory, fadeAnim, slideAnim, searchFocusAnim]
  );

  // Header animations
  const headerTitleOpacity = scrollY.interpolate({
    inputRange: [60, 140],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  const headerBlurOpacity = scrollY.interpolate({
    inputRange: [30, 120],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  const HEADER_TOP = insets.top;
  const HEADER_TOTAL_HEIGHT = HEADER_TOP + 44 + 38;

  // Search bar animated styles
  const searchBorderColor = searchFocusAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["rgba(0,0,0,0.06)", "rgba(0,0,0,0.10)"],
  });
  const searchBg = searchFocusAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [COLORS.cardBg, "rgba(255,255,255,0.95)"],
  });
  const searchShadowOpacity = searchFocusAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.12],
  });

  // Filter products — search across all categories or just current
  const hasSearch = searchText.trim().length > 0;
  const searchLower = searchText.trim().toLowerCase();

  const filteredProducts = hasSearch
    ? category.products.filter((p) =>
        p.name.toLowerCase().includes(searchLower) ||
        (p.designer && p.designer.toLowerCase().includes(searchLower))
      )
    : category.products;

  // Cross-category results (shown when current category has no matches)
  const crossCategoryResults = hasSearch && filteredProducts.length === 0
    ? getAllProducts().filter((p) =>
        p.name.toLowerCase().includes(searchLower) ||
        (p.designer && p.designer.toLowerCase().includes(searchLower))
      )
    : [];

  // Matching suggestions while typing
  const matchingSuggestions = hasSearch
    ? TRENDING_SEARCHES.filter((s) =>
        s.toLowerCase().includes(searchLower) && s.toLowerCase() !== searchLower
      )
    : [];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* ═════════ COMPACT STICKY HEADER ═════════ */}
      <View style={[styles.headerWrapper, { paddingTop: HEADER_TOP }]}>
        <Animated.View style={[StyleSheet.absoluteFill, { opacity: headerBlurOpacity }]}>
          <BlurView intensity={90} tint="light" style={StyleSheet.absoluteFill} />
        </Animated.View>

        {/* Top row: back / title / cart */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.headerBtn}
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <Ionicons name="chevron-back" size={22} color={COLORS.black} />
          </TouchableOpacity>

          <Animated.Text style={[styles.headerTitle, { opacity: headerTitleOpacity }]}>
            {category.title}
          </Animated.Text>

          <View style={styles.headerRight}>
            <TouchableOpacity
              style={styles.headerBtn}
              activeOpacity={0.7}
              onPress={() => {
                searchInputRef.current?.focus();
              }}
            >
              <Ionicons name="search-outline" size={20} color={COLORS.black} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.headerBtn}
              activeOpacity={0.7}
              onPress={() => router.push("/cart")}
            >
              <Ionicons name="bag-outline" size={20} color={COLORS.black} />
              {totalItemCount > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>
                    {totalItemCount > 9 ? "9+" : totalItemCount}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* ═════════ PREMIUM CATEGORY TABS ═════════ */}
        <ScrollView
          ref={tabScrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsContainer}
        >
          {CATEGORY_KEYS.map((key) => {
            const isActive = key === activeCategory;
            return (
              <TouchableOpacity
                key={key}
                activeOpacity={0.7}
                style={[styles.tabPill, isActive && styles.tabPillActive]}
                onPress={() => switchCategory(key)}
              >
                <Ionicons
                  name={CATEGORY_TAB_ICONS[key]}
                  size={14}
                  color={isActive ? COLORS.gold : COLORS.textSecondary}
                  style={{ marginRight: 6 }}
                />
                <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                  {CATEGORY_TAB_LABELS[key]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* ═════════ SCROLLABLE CONTENT ═════════ */}
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: HEADER_TOTAL_HEIGHT, paddingBottom: insets.bottom + 100 }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
      >
        {/* ═════════ COMPACT HERO ═════════ */}
        <View style={styles.heroContainer}>
          <Image source={{ uri: category.heroImg }} style={styles.heroImage} />
          <View style={styles.heroGradient}>
            <View style={styles.heroTextBlock}>
              <Text style={styles.heroTitle}>{category.title}</Text>
              <Text style={styles.heroSubtitle}>{category.subtitle}</Text>
            </View>
          </View>
        </View>

        {/* ═════════ PREMIUM SEARCH BAR ═════════ */}
        <View style={styles.searchSection}>
          <Animated.View
            style={[
              styles.searchBarContainer,
              {
                borderColor: searchBorderColor,
                backgroundColor: searchBg,
                transform: [{ scale: searchPulseAnim }],
              },
              Platform.OS === "ios" && {
                shadowOpacity: searchShadowOpacity,
              },
            ]}
          >
            <Animated.View
              style={[
                styles.searchIconWrap,
                {
                  backgroundColor: searchFocusAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ["rgba(175,148,97,0.08)", "rgba(175,148,97,0.15)"],
                  }),
                },
              ]}
            >
              <Ionicons
                name={isSearchFocused ? "search" : "search-outline"}
                size={16}
                color={isSearchFocused ? COLORS.gold : COLORS.textSecondary}
              />
            </Animated.View>
            <TextInput
              ref={searchInputRef}
              style={styles.searchInput}
              placeholder={`Search in ${CATEGORY_TAB_LABELS[activeCategory]}...`}
              placeholderTextColor="#A8A8A8"
              value={searchText}
              onChangeText={setSearchText}
              onFocus={handleSearchFocus}
              onBlur={handleSearchBlur}
              returnKeyType="search"
              selectionColor={COLORS.gold}
            />
            {hasSearch && (
              <TouchableOpacity
                style={styles.searchClearBtn}
                onPress={handleClearSearch}
                activeOpacity={0.6}
              >
                <View style={styles.searchClearCircle}>
                  <Ionicons name="close" size={12} color="white" />
                </View>
              </TouchableOpacity>
            )}
          </Animated.View>

          {/* Live result count while searching */}
          {hasSearch && (
            <View style={styles.searchResultPill}>
              <Ionicons name="layers-outline" size={12} color={COLORS.gold} />
              <Text style={styles.searchResultText}>
                {filteredProducts.length} {filteredProducts.length === 1 ? "match" : "matches"} in {CATEGORY_TAB_LABELS[activeCategory]}
              </Text>
            </View>
          )}

          {/* Trending / suggestion chips */}
          {isSearchFocused && !hasSearch && (
            <View style={styles.suggestionsSection}>
              <Text style={styles.suggestionsLabel}>TRENDING</Text>
              <View style={styles.suggestionsRow}>
                {TRENDING_SEARCHES.map((s) => (
                  <TouchableOpacity
                    key={s}
                    style={styles.suggestionChip}
                    onPress={() => handleSuggestionTap(s)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="trending-up" size={11} color={COLORS.gold} />
                    <Text style={styles.suggestionChipText}>{s}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Matching suggestions while typing */}
          {hasSearch && matchingSuggestions.length > 0 && (
            <View style={styles.suggestionsRow}>
              {matchingSuggestions.map((s) => (
                <TouchableOpacity
                  key={s}
                  style={styles.suggestionChipAlt}
                  onPress={() => handleSuggestionTap(s)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="search" size={11} color={COLORS.textSecondary} />
                  <Text style={styles.suggestionChipAltText}>{s}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* ═════════ FILTER & COUNT ROW ═════════ */}
        <View style={styles.actionRow}>
          <Text style={styles.resultText}>
            {filteredProducts.length} {filteredProducts.length === 1 ? "Product" : "Products"}
          </Text>
          <TouchableOpacity style={styles.filterBtn} activeOpacity={0.7}>
            <Ionicons name="options-outline" size={15} color={COLORS.black} />
            <Text style={styles.filterText}>Filter & Sort</Text>
          </TouchableOpacity>
        </View>

        {/* ═════════ ANIMATED PRODUCT GRID ═════════ */}
        <Animated.View
          style={[
            styles.gridContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map((item) => {
              const inCart = isInCart(item.id);
              return (
                <TouchableOpacity key={item.id} activeOpacity={0.9} style={styles.productCard}>
                  <View style={styles.imageContainer}>
                    <Image source={{ uri: item.img }} style={styles.productImg} />
                    {item.label && (
                      <View style={styles.labelBadge}>
                        <Text style={styles.labelText}>{item.label}</Text>
                      </View>
                    )}
                    <TouchableOpacity style={styles.heartBtn} activeOpacity={0.7}>
                      <BlurView intensity={60} tint="light" style={styles.heartBlur}>
                        <Ionicons name="heart-outline" size={16} color={COLORS.black} />
                      </BlurView>
                    </TouchableOpacity>
                  </View>

                  <View style={styles.productInfo}>
                    {item.designer && (
                      <Text style={styles.designerText}>{item.designer}</Text>
                    )}
                    <Text style={styles.productName} numberOfLines={1}>
                      {item.name}
                    </Text>
                    <View style={styles.priceRow}>
                      <Text style={styles.productPrice}>{item.price}</Text>
                      <TouchableOpacity
                        style={[
                          styles.addToBagBtn,
                          inCart && styles.addToBagBtnActive,
                        ]}
                        activeOpacity={0.8}
                        onPress={() => handleToggleItem(item)}
                      >
                        <Ionicons
                          name={inCart ? "checkmark" : "add"}
                          size={16}
                          color="white"
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })
          ) : (
            <View style={styles.emptySearch}>
              <View style={styles.emptySearchIcon}>
                <Ionicons name="search" size={32} color={COLORS.goldLight} />
              </View>
              <Text style={styles.emptySearchTitle}>
                No results in {CATEGORY_TAB_LABELS[activeCategory]}
              </Text>
              <Text style={styles.emptySearchSub}>
                {crossCategoryResults.length > 0
                  ? `Found ${crossCategoryResults.length} match${crossCategoryResults.length > 1 ? "es" : ""} in other categories`
                  : "Try a different search term"}
              </Text>

              {/* Cross-category results */}
              {crossCategoryResults.length > 0 && (
                <View style={styles.crossCategorySection}>
                  {crossCategoryResults.slice(0, 4).map((item) => (
                    <TouchableOpacity
                      key={item.id}
                      style={styles.crossResultCard}
                      onPress={() => {
                        switchCategory(item.categoryKey);
                        setSearchText("");
                      }}
                      activeOpacity={0.8}
                    >
                      <Image source={{ uri: item.img }} style={styles.crossResultImg} />
                      <View style={styles.crossResultInfo}>
                        <Text style={styles.crossResultName} numberOfLines={1}>{item.name}</Text>
                        <Text style={styles.crossResultCat}>{CATEGORY_TAB_LABELS[item.categoryKey]}</Text>
                      </View>
                      <Text style={styles.crossResultPrice}>{item.price}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              <TouchableOpacity
                style={styles.clearSearchBtn}
                onPress={handleClearSearch}
                activeOpacity={0.7}
              >
                <Ionicons name="close-circle-outline" size={16} color={COLORS.gold} />
                <Text style={styles.clearSearchText}>Clear Search</Text>
              </TouchableOpacity>
            </View>
          )}
        </Animated.View>
      </Animated.ScrollView>

      {/* ═════════ TOAST NOTIFICATION ═════════ */}
      {toast && (
        <Animated.View
          style={[
            styles.toastWrapper,
            {
              bottom: insets.bottom + 20,
              opacity: toastAnim,
              transform: [
                {
                  translateY: toastAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [40, 0],
                  }),
                },
                {
                  scale: toastAnim.interpolate({
                    inputRange: [0, 0.5, 1],
                    outputRange: [0.9, 1.02, 1],
                  }),
                },
              ],
            },
          ]}
        >
          <BlurView intensity={90} tint="dark" style={styles.toastBlur}>
            <View style={styles.toastContent}>
              <View style={[
                styles.toastIconCircle,
                toast.type === "add" ? styles.toastIconAdd : styles.toastIconRemove,
              ]}>
                <Ionicons
                  name={toast.type === "add" ? "checkmark" : "close"}
                  size={14}
                  color="white"
                />
              </View>
              <Text style={styles.toastText}>{toast.message}</Text>
              <TouchableOpacity
                style={styles.toastViewCart}
                onPress={() => router.push("/cart")}
                activeOpacity={0.7}
              >
                <Text style={styles.toastViewCartText}>VIEW BAG</Text>
                <Ionicons name="arrow-forward" size={12} color={COLORS.gold} />
              </TouchableOpacity>
            </View>
          </BlurView>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },

  /* ── Compact Header ── */
  headerWrapper: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    backgroundColor: "rgba(246,245,241,0.85)",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.subtleBorder,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    height: 44,
  },
  headerBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  headerTitle: {
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 2,
    color: COLORS.black,
    textTransform: "uppercase",
  },

  /* ── Cart Badge ── */
  cartBadge: {
    position: "absolute",
    top: 2,
    right: 2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.gold,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  cartBadgeText: {
    fontSize: 10,
    fontWeight: "800",
    color: "white",
  },

  /* ── Premium Search Bar ── */
  searchSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 4,
  },
  searchBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    paddingHorizontal: 14,
    height: 48,
    borderWidth: 1,
    gap: 10,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 8,
      },
      android: { elevation: 1 },
    }),
  },
  searchIconWrap: {
    width: 30,
    height: 30,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontWeight: "500",
    color: COLORS.black,
    padding: 0,
  },
  searchClearBtn: {
    padding: 4,
  },
  searchClearCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "rgba(0,0,0,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  searchResultPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 10,
    paddingHorizontal: 4,
  },
  searchResultText: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },

  /* ── Search Suggestions ── */
  suggestionsSection: {
    marginTop: 14,
  },
  suggestionsLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: COLORS.textSecondary,
    letterSpacing: 2,
    marginBottom: 10,
    paddingHorizontal: 2,
  },
  suggestionsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 2,
  },
  suggestionChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: COLORS.goldSubtle,
    borderWidth: 1,
    borderColor: "rgba(175,148,97,0.18)",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },
  suggestionChipText: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.gold,
  },
  suggestionChipAlt: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: COLORS.cardBg,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },
  suggestionChipAltText: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },

  /* ── Premium Category Tabs ── */
  tabsContainer: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    paddingTop: 2,
    gap: 8,
  },
  tabPill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.6)",
    borderWidth: 1,
    borderColor: COLORS.subtleBorder,
  },
  tabPillActive: {
    backgroundColor: COLORS.goldSubtle,
    borderColor: COLORS.gold,
  },
  tabText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },
  tabTextActive: {
    color: COLORS.gold,
    fontWeight: "700",
  },

  /* ── Hero (Compact) ── */
  heroContainer: {
    width: "100%",
    height: 300,
    position: "relative",
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
    justifyContent: "flex-end",
  },
  heroTextBlock: {
    padding: 22,
    paddingBottom: 32,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "white",
    letterSpacing: 2,
    marginBottom: 6,
  },
  heroSubtitle: {
    fontSize: 15,
    color: "rgba(255,255,255,0.88)",
    fontWeight: "500",
  },

  /* ── Action Row ── */
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  resultText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.textSecondary,
    letterSpacing: 0.3,
  },
  filterBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: COLORS.surfaceWhite,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.subtleBorder,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
      },
      android: { elevation: 1 },
    }),
  },
  filterText: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.black,
  },

  /* ── Product Grid ── */
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 15,
    justifyContent: "space-between",
  },
  productCard: {
    width: (width - 45) / 2,
    marginBottom: 24,
    backgroundColor: "transparent",
  },
  imageContainer: {
    width: "100%",
    aspectRatio: 0.8,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: COLORS.cardBg,
    position: "relative",
  },
  productImg: {
    width: "100%",
    height: "100%",
  },
  labelBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: COLORS.black,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  labelText: {
    fontSize: 8,
    fontWeight: "800",
    color: "white",
    letterSpacing: 1,
  },
  heartBtn: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    overflow: "hidden",
  },
  heartBlur: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  productInfo: {
    marginTop: 12,
  },
  designerText: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 4,
  },
  productName: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.black,
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  productPrice: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.black,
  },
  addToBagBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.gold,
    justifyContent: "center",
    alignItems: "center",
  },
  addToBagBtnActive: {
    backgroundColor: COLORS.success,
  },

  /* ── Empty Search ── */
  emptySearch: {
    width: "100%",
    alignItems: "center",
    paddingVertical: 50,
    paddingHorizontal: 30,
  },
  emptySearchIcon: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: COLORS.goldSubtle,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  emptySearchTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.black,
    marginBottom: 6,
  },
  emptySearchSub: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 16,
  },

  /* ── Cross-category results ── */
  crossCategorySection: {
    width: "100%",
    marginTop: 8,
    marginBottom: 20,
    borderRadius: 18,
    backgroundColor: COLORS.surfaceWhite,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.subtleBorder,
  },
  crossResultCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.subtleBorder,
  },
  crossResultImg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.cardBg,
  },
  crossResultInfo: {
    flex: 1,
    marginLeft: 12,
  },
  crossResultName: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.black,
  },
  crossResultCat: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.gold,
    marginTop: 2,
  },
  crossResultPrice: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.black,
  },
  clearSearchBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.gold,
  },
  clearSearchText: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.gold,
  },

  /* ── Toast Notification ── */
  toastWrapper: {
    position: "absolute",
    left: 16,
    right: 16,
    zIndex: 200,
  },
  toastBlur: {
    borderRadius: 20,
    overflow: "hidden",
  },
  toastContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 18,
    gap: 12,
  },
  toastIconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
  },
  toastIconAdd: {
    backgroundColor: COLORS.success,
  },
  toastIconRemove: {
    backgroundColor: "#C0392B",
  },
  toastText: {
    flex: 1,
    fontSize: 14,
    fontWeight: "700",
    color: "white",
  },
  toastViewCart: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  toastViewCartText: {
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.gold,
    letterSpacing: 1,
  },
});
