/* Images: Royalty-Free Unsplash */
/* Author: Alex Lupu */

import React, { useCallback, useMemo } from "react";
import {
  Alert,
  Button,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const COLORS = {
  bg: "#0f0f10",
  fg: "#fafafa",
  subtle: "#9aa0a6",
  accent: "#3897f0",
  chip: "#2a2a2a",
  nav: "#111",
  border: "#222",
};

const AVATAR_URI =
  "https://images.unsplash.com/photo-1768595408288-22f8215ba8e9?q=80&w=828&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const POST_IMAGES = [
  "https://images.unsplash.com/photo-1770287691979-6b8ec41f5331?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=652&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1768149712752-bf2aa65439e8?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];

function TopBar() {
  return (
    <View style={styles.topBar}>
      <View style={styles.iconSquare} />
      <Text style={styles.topTitle}>Alex</Text>
      <View style={styles.topRight}>
        <View style={styles.iconSquare} />
        <View style={styles.iconSquare} />
      </View>
    </View>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function HighlightsRow({ avatarUri }: { avatarUri: string }) {
  const labels = ["SAIT", "Friends", "Trips", "Work", "Random"];
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.highlightsContent}
      style={styles.highlights}
    >
      {labels.map((l, idx) => (
        <View key={`${l}-${idx}`} style={styles.highlight}>
          <View style={styles.highlightRing}>
            <Image source={{ uri: avatarUri }} style={styles.highlightAvatar} fadeDuration={120} />
          </View>
          <Text style={styles.highlightLabel} numberOfLines={1}>
            {l}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

function TabsRow() {
  return (
    <View style={styles.tabs}>
      <View style={[styles.tab, styles.tabActive]}>
        <Text style={[styles.tabText, styles.tabTextActive]}>Posts</Text>
      </View>
      <View style={styles.tab}>
        <Text style={styles.tabText}>Reels</Text>
      </View>
      <View style={styles.tab}>
        <Text style={styles.tabText}>Tagged</Text>
      </View>
    </View>
  );
}

function PhotoGrid({ uris }: { uris: string[] }) {
  return (
    <View style={styles.grid}>
      {uris.map((uri, idx) => (
        <View key={`${uri}-${idx}`} style={styles.gridCell}>
          <Image source={{ uri }} style={styles.gridImg} resizeMode="cover" fadeDuration={150} />
        </View>
      ))}
    </View>
  );
}

function BottomNav() {
  return (
    <View style={styles.bottomNav}>
      {Array.from({ length: 5 }).map((_, i) => (
        <View key={`nav-${i}`} style={styles.navIcon} />
      ))}
    </View>
  );
}

export default function Index() {
  const onPressAlert = useCallback(() => {
    Alert.alert("Alert Button pressed");
  }, []);

  const images = useMemo(() => POST_IMAGES, []);

  return (
    <SafeAreaView style={styles.screen}>
      <TopBar />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Profile header */}
        <View style={styles.profileHeader}>
          <Image source={{ uri: AVATAR_URI }} style={styles.profileAvatar} fadeDuration={120} />

          <View style={styles.statsRow}>
            <Stat value="9" label="Posts" />
            <Stat value="214" label="Followers" />
            <Stat value="180" label="Following" />
          </View>
        </View>

        {/* Name + bio */}
        <View style={styles.bio}>
          <Text style={styles.name}>Alex</Text>
          <Text style={styles.bioText}>Software Dev student</Text>
        </View>

        {/* Buttons */}
        <View style={styles.btnRow}>
          <Pressable style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}>
            <Text style={styles.primaryBtnText}>Edit profile</Text>
          </Pressable>
          <Pressable style={({ pressed }) => [styles.secondaryBtn, pressed && styles.pressed]}>
            <Text style={styles.secondaryBtnText}>Share profile</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.iconBtn, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel="More"
          >
            <Text style={styles.iconBtnText}>+</Text>
          </Pressable>
        </View>

        {/* Story highlights */}
        <HighlightsRow avatarUri={AVATAR_URI} />

        {/* Tabs */}
        <TabsRow />

        {/* Grid */}
        <PhotoGrid uris={images} />

        <View style={{ height: 160 }} />
      </ScrollView>

      <BottomNav />

      <View style={styles.alertBar}>
        <Button title="Alert" onPress={onPressAlert} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.bg },
  content: { paddingBottom: 0 },

  topBar: {
    paddingTop: 6,
    paddingHorizontal: 16,
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  topTitle: { color: COLORS.fg, fontSize: 18, fontWeight: "700" },
  topRight: { flexDirection: "row", alignItems: "center" },
  iconSquare: { width: 22, height: 22, borderRadius: 6, backgroundColor: COLORS.chip, marginLeft: 10 },

  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 10,
  },
  profileAvatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: "#333" },
  statsRow: { flex: 1, flexDirection: "row", justifyContent: "space-around" },
  stat: { alignItems: "center" },
  statValue: { color: COLORS.fg, fontSize: 16, fontWeight: "700" },
  statLabel: { color: COLORS.subtle, fontSize: 12, marginTop: 2 },

  bio: { paddingHorizontal: 16, paddingBottom: 10 },
  name: { color: COLORS.fg, fontSize: 16, fontWeight: "700", marginBottom: 4 },
  bioText: { color: COLORS.fg, opacity: 0.9, marginBottom: 4 },
  bioLink: { color: COLORS.accent, fontWeight: "600" },

  btnRow: { flexDirection: "row", paddingHorizontal: 16, paddingBottom: 10, gap: 8 },
  primaryBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: COLORS.chip,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryBtnText: { color: COLORS.fg, fontWeight: "700" },
  secondaryBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#181818",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryBtnText: { color: COLORS.fg, fontWeight: "700" },
  iconBtn: {
    width: 44,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#181818",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },
  iconBtnText: { color: COLORS.fg, fontWeight: "800", fontSize: 16, marginTop: -1 },
  pressed: { opacity: 0.75 },

  highlights: { paddingVertical: 10 },
  highlightsContent: { paddingLeft: 16, paddingRight: 10 },
  highlight: { width: 76, alignItems: "center", marginRight: 12 },
  highlightRing: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#181818",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },
  highlightAvatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: "#333" },
  highlightLabel: { color: COLORS.fg, fontSize: 12, marginTop: 6, maxWidth: 72 },

  tabs: {
    flexDirection: "row",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
  },
  tab: { flex: 1, paddingVertical: 12, alignItems: "center" },
  tabActive: { borderBottomWidth: 2, borderBottomColor: COLORS.fg },
  tabText: { color: COLORS.subtle, fontWeight: "700" },
  tabTextActive: { color: COLORS.fg },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  gridCell: {
    width: "33.3333%",
    aspectRatio: 1,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.bg,
  },
  gridImg: { width: "100%", height: "100%", backgroundColor: "#222" },

  bottomNav: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 56,
    height: 56,
    backgroundColor: COLORS.nav,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: COLORS.border,
  },
  navIcon: { width: 26, height: 26, borderRadius: 6, backgroundColor: COLORS.chip },

  alertBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: 10,
    backgroundColor: "#0c0c0c",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: COLORS.border,
  },
});
