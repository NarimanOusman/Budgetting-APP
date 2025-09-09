import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // ✅ Container (capitalized as you noted)
  Container: {
    flex: 1, // 👈 Critical for layout
    paddingTop: 10,
    backgroundColor: "#f8f9fa", // optional but nice for contrast
  },

  profile_Container: {
    backgroundColor: "#508200ff",
    borderRadius: 9,
    marginHorizontal: 6,
    paddingBottom: 25,
  },

  Container2: {
    alignItems: "center",
    backgroundColor: "#508200ff",
    paddingTop: 4,
    paddingBottom: 10,
    marginHorizontal: 11,
    marginTop: 9,
    borderRadius: 10,
    borderWidth: 2, // ✅ 'border' is not a valid RN style — use borderWidth
    borderColor: "#ffffff",
  },

  profileImage: {
    width: 90,
    height: 90,
    marginBottom: 10,
    marginTop: 9,
  },

  profile_Name: {
    fontSize: 18,
    fontFamily: "times new roman", // ⚠️ Make sure this font is available or fallback
    color: "#ffffff",
    bottom: 2, // ⚠️ Consider using marginBottom instead for better predictability
  },

  profile_email: {
    fontSize: 13,
    fontFamily: "times new roman",
    color: "#ffffff",
  },

  edit: {
    width: 24,
    height: 24,
  },

  profile_button: {
    flexDirection: "row", // ✅ 'display: flex' is default in RN — no need to specify
    alignItems: "center",
    gap: 5, // ✅ Supported in React Native 0.71+ (if older, use marginLeft on children)
    paddingTop: 5,
    marginTop: -2, // ⚠️ Negative margin might cause overlap — test on different screens
  },

  edit_text: {
    fontSize: 13,
    fontFamily: "times new roman",
    color: "#ffffff",
  },

  // === MODERN SETTINGS CARD ===
  settingContainer: {
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 24,
    borderRadius: 16,
    backgroundColor: "#ffffff",

    // Subtle shadow for depth
    elevation: 4, // Android
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,

    // Optional inner border for crisp edge
    borderWidth: 1,
    borderColor: "#ebeef2",
    overflow: "hidden",
  },

  // === SETTINGS HEADER (iOS-Style) ===
  setting: {
    fontFamily: "Inter_600Bold", // Or System font
    fontSize: 15,
    fontWeight: "bold",
    color: "#333",
    paddingLeft: 18,
    paddingTop: 14,
    paddingBottom: 6,
    letterSpacing: 0.6,
    opacity: 0.85,
    backgroundColor: "#f9fbfd",
    borderBottomWidth: 1,
    borderBottomColor: "#eaeef2",
  },

  // === SETTINGS ITEM (Clean Row) ===
  settingInfo: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 16, // ✅ 44+px touch target (accessibility compliant)r
    borderBottomWidth: 1,
    borderBottomColor: "#f0f2f5",

    // Smooth transition on press (via TouchableOpacity)
    backgroundColor: "#ffffff",
  },

  // === SETTING TEXT (Crisp & Readable) ===
  settingText: {
    fontFamily: "Inter_500Medium",
    fontSize: 15,
    color: "#1a1a1a",
    marginLeft: 14,
    flex: 1,
  },

  // Optional: Icon tint (if using tintColor)
  icon: {
    width: 24,
    height: 24,
    Color: "#2d6a4f", // Deep green (trust + finance)
  },

  baseText: {
    fontSize: 14,
    color: "#555",
    fontWeight: "500",
    fontStyle: "italic",
    textAlign: "center",
    letterSpacing: 0.8,
  },
});

export default styles;
