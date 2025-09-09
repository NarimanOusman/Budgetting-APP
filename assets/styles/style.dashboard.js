// /assets/styles/style.dashboard.js
import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#def7b5ff", // Soft light gray-blue (calm, modern)
    paddingHorizontal: 10,
    // No paddingTop/Bottom here — handled inline via useSafeAreaInsets
  },
  logo: {
    width: 90,
    height: 90,
  },
  profile: {
    width: 45,
    height: 45,
    marginRight: 10,
  },
  scroll: { paddingTop: 15 },
  dashtop: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#508200ff",
    textAlign: "center",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    color: "#4a7504ff",
    textAlign: "center",
    lineHeight: 15,
    marginBottom: 24,
    paddingHorizontal: 20,
    fontWeight: "500",
  },
  floatingButton: {
    marginTop: 40,

    width: 100, // wider
    height: 40, // shorter than circle
    borderRadius: 10, // small rounding for rectangle
    backgroundColor: "#709830ff",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 5,
  },
  container2: {
    display: "flex",
    flexDirection: "row",
    gap: 32,

    paddingHorizontal: 15,
    paddingVertical: 10,
    border: 4,
    borderColor: "#9abd62ff",
    borderWidth: 2,
    borderRadius: 8,
  },
  plus: {
    fontSize: 32,
    color: "#fff",
    marginTop: -2,
    fontWeight: "bold",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: 250,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
  },
  actionButton: {
    width: "100%",
    paddingVertical: 12,
    borderRadius: 8,
    marginVertical: 6,
    alignItems: "center",
  },
  actionText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
  cancelButton: {
    marginTop: 10,
  },
  cancelText: {
    color: "#555",
    fontSize: 14,
  },

  balance: {
    fontSize: 20,
    fontWeight: "700",
    color: "#333",
    marginBottom: 8,
  },
  expenses: {
    fontSize: 16,
    color: "red",
    marginBottom: 4,
  },
  income: {
    fontSize: 16,
    color: "green",
  },
  container3: {
    marginTop: 20,
    padding: 16,
    backgroundColor: "#9abd62ff",

    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  heading: {
    fontSize: 19,
    fontWeight: "700",
    backgroundColor: "#fff",
    textAlign: "center",
    paddingVertical: 8,
    borderRadius: 6,
    color: "#508200ff ",
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },

  recordCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,

    borderBottomColor: "#faf7f7ff",
  },
  titlee: {
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    color: "#111111ff",
    marginTop: 2,
    marginBottom: 4,
  },
  amount: {
    fontSize: 16,
    fontWeight: "600",
    color: "red",
  },

  viewbtn: {
    marginTop: 15,
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 40,
    borderRadius: 6,
    alignSelf: "center",
    shadowColor: "#000",
  },
  viewbtnPressed: {
    backgroundColor: "#4e6f02ff",
    transform: [{ scale: 0.96 }],
  },
  viewtext: {
    color: "#black",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
});
