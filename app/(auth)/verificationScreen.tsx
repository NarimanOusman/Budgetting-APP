import styles from "@/assets/styles/style.auth";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Image,
  NativeSyntheticEvent,
  Text,
  TextInput,
  TextInputKeyPressEventData,
  TouchableOpacity,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

const VerificationScreen = () => {
  const [code, setCode] = useState<string[]>(["", "", "", ""]);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const inputs = useRef<(TextInput | null)[]>(Array(4).fill(null));
  const router = useRouter();

  const setRef = (index: number) => (ref: TextInput | null) => {
    inputs.current[index] = ref;
  };

  const handleChange = (text: string, index: number) => {
    if (/^\d?$/.test(text)) {
      const newCode = [...code];
      newCode[index] = text;
      setCode(newCode);

      if (text && index < 3) {
        inputs.current[index + 1]?.focus();
      }

      // Optional: Auto-submit when full code entered
      const fullCode = newCode.join("");
      if (fullCode.length === 4) {
        // Can auto-submit here if desired
      }
    }
  };

  const handleKeyPress = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number
  ) => {
    if (e.nativeEvent.key === "Backspace" && code[index] === "" && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleVerification = () => {
    const enteredCode = code.join("");
    if (enteredCode.length === 4) {
      router.push("/(auth)/resetPassword");
    } else {
      alert("Please enter the full 4-digit code.");
    }
  };

  return (
    <KeyboardAwareScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ flexGrow: 1 }}
      enableOnAndroid={true}
      enableAutomaticScroll={true}
    >
      <View style={styles.container}>
        <Text style={styles.text}>Account Verification</Text>
        <Image
          style={styles.image}
          source={require("@/assets/images/verify.png")}
        />

        <Text style={styles.textverify}>
          We have sent you a verification code, use it to activate your account
        </Text>

        <View style={styles.rows}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              style={[
                styles.inputCode,
                focusedIndex === index && styles.inputCodeFocused,
              ]}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              onFocus={() => setFocusedIndex(index)}
              onBlur={() => setFocusedIndex(null)}
              keyboardType="numeric"
              inputMode="numeric"
              maxLength={1}
              textContentType="oneTimeCode"
              ref={setRef(index)}
              accessibilityLabel={`Digit ${index + 1} of verification code`}
            />
          ))}
        </View>

        <TouchableOpacity style={styles.button} onPress={handleVerification}>
          <Text style={styles.buttonText}>Verify Account</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAwareScrollView>
  );
};

export default VerificationScreen;
