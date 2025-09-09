import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import style from "../assets/styles/style.welcomeScreen";

export default function Index() {
  const router = useRouter();
  const handleNext = () => {
    // Handle navigation to the next screen
    router.push("/(auth)");
  };

  return (
    <View style={style.container}>
      <Image
        style={style.image}
        source={require("../assets/images/image.png")}
      />
      <Text style={style.text}>Secure your finance with us !</Text>
      <Text style={style.subText}>Let our App handle your bills</Text>
      <TouchableOpacity style={style.button} onPress={handleNext}>
        <Text style={style.buttonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}
