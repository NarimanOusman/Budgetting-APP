import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },
  text: {
    fontSize: 24,
    fontWeight: "semibold",
    fontFamily: "times new roman",
  },
  image: {
    width: 350,
    height: 350,
  },
  subText: {
    top: 10,
    fontSize: 16,
    fontWeight: "regular",
    fontFamily: "times new roman",
  },
  button: {
    marginTop: 90,
    backgroundColor: "#D21D4F",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 100,
    elevation: 3,
    width: 278,
    height: 58,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "semibold",
    textAlign: "center",
    fontFamily: "times new roman",
  },

  //////////////
  list: {
    padding: 5,
  },

  imageProduits: {
    width: 100,
    height: 100,
    borderRadius: 100,
  },
  flexProduits: {
    display: "flex",
    flexDirection: "row",
    gap: 20,
    padding: 10,
    flex: 1,
  },
  category: {
    fontFamily: "times new roman",
    fontWeight: "bold",
    color: "#D21D4F",
    marginBottom: 10,
  },
  title: {
    width: 200,
    flexWrap: "wrap-reverses",
  },
});

export default styles;
