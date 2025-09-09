import { StyleSheet } from "react-native";
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  header: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
  profileName: {
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 10,
    fontFamily: "times new roman",
    opacity: 0.7,
  },
  content: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    padding: 10,
  },
  notify: {
    width: 25,
    height: 25,
  },
  balance: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
    backgroundColor: "#877f7fff",
    borderRadius: 10,
    marginHorizontal: 5,
  },
  balanceInfo: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignContent: "center",
    justifyContent: "center",
  },
  flag: {
    display: "flex",
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
  },
  balanceText: {
    fontSize: 24,
    fontWeight: "bold",
    fontFamily: "times new roman",
    opacity: 0.7,
    color: "#ffffff",
  },
  balanceAmount: {
    fontSize: 14,
    fontWeight: "bold",
    fontFamily: "times new roman",
    opacity: 0.7,
    color: "#ffffff",
  },
  us: {
    width: 40,
    height: 40,
  },
  down: {
    width: 25,
    height: 25,
    paddingLeft: 5,
  },
  buttons: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    top: 10,
    gap: 5,
  },

  plusButton: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E72057",
    borderRadius: 100,
    padding: 10,
    paddingHorizontal: 15,
  },
  plusButtonText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#ffffff",
  },
  transferButton: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f4f6ff",
    borderRadius: 100,
    padding: 10,
    paddingHorizontal: 25,
    borderColor: "#E72057",
    borderWidth: 1,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#E72057",
  },
  buttonIcon: {
    width: 20,
    height: 20,
    marginRight: 5,
  },
  dotContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 5,
    padding: 10,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 12.5,
    backgroundColor: "#E72057",
  },
  transactionHeader: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
  },
  transactionHeaderText: {
    fontSize: 16,
    fontWeight: "semibold",
    fontFamily: "times new roman",
    top: 5,
    opacity: 0.7,
  },
  transactionList: {
    display: "flex",
    flexDirection: "row",
    gap: 10,
    paddingVertical: 15,
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#D9D9D9",
    marginHorizontal: 7,
    borderRadius: 10,
    paddingHorizontal: 14,
    top: 5,
    marginBottom: 10,
  },
  transactionIcon: {
    width: 50,
    height: 50,
    backgroundColor: "#e9e999ff", // Yellow background
    borderRadius: 10, // Slightly rounded (not full circle)
    justifyContent: "center", // Center vertically
    alignItems: "center", // Center horizontally
    padding: 10, // ✅ Add padding inside (creates space around icon)
  },

  transactionIconImage: {
    width: 30, // Icon takes less space → leaves room for padding
    height: 30,
    resizeMode: "contain", // Maintain aspect ratio
    // Optional: tint color
    // tintColor: "#000",
  },

  transactionTitle: {
    fontSize: 16,
    fontWeight: "semibold",
    color: "#232222ff",
    fontFamily: "times new roman",
  },
  transactionDate: {
    fontSize: 14,
    fontWeight: "regular",
    color: "#232222ff",
    fontFamily: "times new roman",
    top: 5,
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: "semibold",
    color: "#940101ff",
    fontFamily: "times new roman",
  },
});
export default styles;
