import edit from "@/assets/images/edit.png";
import profile_image from "@/assets/images/profile_image.png";
import styles from "@/assets/styles/style.profile";
import AntDesign from "@expo/vector-icons/AntDesign";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React, { useEffect, useRef } from "react";
import { Animated, Image, Text, TouchableOpacity, View } from "react-native";

const Profile = () => {
  // Animation values
  const containerAnim = useRef(new Animated.Value(0)).current;
  const settingsAnim = useRef(new Animated.Value(0)).current;
  const textAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Reset all animations
    containerAnim.setValue(0);
    settingsAnim.setValue(0);
    textAnim.setValue(0);

    // Staggered animation sequence
    Animated.parallel([
      // 1. Profile Header: Slide up & fade
      Animated.timing(containerAnim, {
        toValue: 1,
        duration: 800,
        delay: 200,
        useNativeDriver: true,
      }),

      // 2. Settings: Slide up with slight delay
      Animated.timing(settingsAnim, {
        toValue: 1,
        duration: 700,
        delay: 400,
        useNativeDriver: true,
      }),

      // 3. Final Text: Pulse + fade with shine
      Animated.sequence([
        Animated.delay(900),
        Animated.spring(textAnim, {
          toValue: 1,
          tension: 50,
          friction: 8,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  // Interpolations
  const translateY = containerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [30, 0],
  });

  const settingsTranslateY = settingsAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [20, 0],
  });

  const scale = textAnim.interpolate({
    inputRange: [0, 0.7, 1],
    outputRange: [0.8, 1.1, 1],
  });

  const opacity = textAnim;

  return (
    <View style={styles.Container}>
      {/* === PROFILE HEADER (Slide Up) === */}
      <Animated.View
        style={[
          styles.profile_Container,
          {
            opacity: containerAnim,
            transform: [{ translateY }],
          },
        ]}
      >
        <View style={styles.Container2}>
          <Image source={profile_image} style={styles.profileImage} />
          <Text style={styles.profile_Name}>Nariman Osman</Text>
          <Text style={styles.profile_email}>narimanrobo8@gmail.com</Text>
          <TouchableOpacity style={styles.profile_button}>
            <Text style={styles.edit_text}>Edit Profile</Text>
            <Image source={edit} style={styles.edit} />
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* === SETTINGS SECTION (Slide Up) === */}
      <Animated.View
        style={[
          styles.settingContainer,
          {
            opacity: settingsAnim,
            transform: [{ translateY: settingsTranslateY }],
          },
        ]}
      >
        <Text style={styles.setting}>App Setting</Text>

        <TouchableOpacity
          style={styles.settingInfo}
          onPress={() => console.log("Theme pressed")}
        >
          <MaterialIcons name="dark-mode" size={24} style={styles.icon} />
          <Text style={styles.settingText}>Theme</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.settingInfo}
          onPress={() => console.log("Currency pressed")}
        >
          <MaterialIcons
            name="currency-exchange"
            size={24}
            style={styles.icon}
          />
          <Text style={styles.settingText}>Default Currency</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.settingInfo}
          onPress={() => console.log("Budget Reset Day pressed")}
        >
          <FontAwesome5 name="calendar-alt" size={24} style={styles.icon} />
          <Text style={styles.settingText}>Budget Reset Day</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.settingInfo}
          onPress={() => console.log("Clear All Data pressed")}
        >
          <AntDesign name="delete" size={24} style={styles.icon} />
          <Text style={styles.settingText}>Clear All Data</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.settingInfo}
          onPress={() => console.log("Secure Data pressed")}
        >
          <FontAwesome5 name="lock" size={24} style={styles.icon} />
          <Text style={styles.settingText}>Secure Data</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.settingInfo}
          onPress={() => console.log("Language pressed")}
        >
          <Ionicons name="language-outline" size={24} style={styles.icon} />
          <Text style={styles.settingText}>Language</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* === FINAL TEXT (Pulse + Shine) === */}
      <Animated.View
        style={{
          opacity,
          transform: [{ scale }],
          alignItems: "center",
          marginTop: 20,
        }}
      >
        {/* Optional: Add sparkle emojis */}
        <Text style={[styles.base, { flexDirection: "row" }]}>
          <Text style={styles.baseText}>Thanks for choosing this App! 🎉</Text>
        </Text>
      </Animated.View>
    </View>
  );
};

export default Profile;
