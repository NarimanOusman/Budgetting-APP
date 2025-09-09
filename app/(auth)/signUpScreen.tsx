import styles from "@/assets/styles/style.auth";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

const signUpScreen = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSignup = () => {
    // Handle signup logic here
    router.push("/home");
  };

  const handleSignin = () => {
    // Handle signin navigation here
    router.push("/(auth)");
  };

  return (
    <KeyboardAwareScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ flexGrow: 1 }}
      enableOnAndroid={true}
      enableAutomaticScroll={true}
    >
      <View style={styles.container}>
        <Text style={styles.text}>Sign Up To Continue</Text>
        <Image
          style={styles.image}
          source={require("@/assets/images/signup.png")}
        />
        <TextInput
          style={styles.input}
          placeholder="Enter your Name"
          value={name}
          onChangeText={setName}
          placeholderTextColor="#999999"
        />
        <TextInput
          style={styles.input}
          placeholder="Enter your Email"
          value={email}
          onChangeText={setEmail}
          placeholderTextColor="#999999"
        />
        <TextInput
          style={styles.input}
          placeholder="Enter your Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholderTextColor="#999999"
        />
        <View>
          <Text style={styles.label}>
            Already have an Account?{"  "}
            <TouchableOpacity onPress={handleSignin}>
              <Text style={styles.signupText}>Sign In</Text>
            </TouchableOpacity>
          </Text>
        </View>
        <TouchableOpacity style={styles.button} onPress={handleSignup}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAwareScrollView>
  );
};

export default signUpScreen;
