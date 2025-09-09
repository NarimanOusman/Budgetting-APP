import down from "@/assets/images/arrow.png";
import notification from "@/assets/images/notification.png";
import plus from "@/assets/images/plus.png";
import profile_image from "@/assets/images/profile_image.png";
import transfer from "@/assets/images/transfer.png";
import flag from "@/assets/images/us.png";
import styles from "@/assets/styles/style.home";
import ListComponent from "@/components/list";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function index() {
  // ✅ Declare `router` ONCE at the top
  const router = useRouter();

  // ✅ Handler 1: Go to profile
  function handleProfile() {
    router.push("/profile"); // ✅ Correct — if you have /app/profile.tsx
  }

  // ✅ Handler 2: Go to dashboard
  function handleDashboard() {
    router.push("/dashboard"); // ✅ Correct — if you have /app/dashboard.tsx
  }
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleProfile}>
            <Image source={profile_image} style={styles.profileImage} />
          </TouchableOpacity>
          <Text style={styles.profileName}>Nariman Osman Robo</Text>
        </View>
        <Image source={notification} style={styles.notify} />
      </View>
      <View style={styles.balance}>
        <View style={styles.balanceInfo}>
          <Text style={styles.balanceText}>Total Balance</Text>
          <Text style={styles.balanceAmount}>US $1000</Text>
        </View>
        <View style={styles.flag}>
          <Image source={flag} style={styles.us} />
          <Image source={down} style={styles.down} />
        </View>
      </View>
      <View style={styles.buttons}>
        <TouchableOpacity>
          <View style={styles.plusButton}>
            <Image source={plus} style={styles.buttonIcon} />
            <Text style={styles.plusButtonText}>Add Money</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity>
          <View style={styles.transferButton}>
            <Image source={transfer} style={styles.buttonIcon} />
            <Text style={styles.buttonText}>Transfer</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.dotContainer} onPress={handleDashboard}>
          <View style={styles.dot}></View>
          <View style={styles.dot}></View>
          <View style={styles.dot}></View>
        </TouchableOpacity>
      </View>
      <View style={styles.transactionHeader}>
        <Text style={styles.transactionHeaderText}>Recent Activities</Text>
        <Text style={styles.transactionHeaderText}>View All</Text>
      </View>
      <ListComponent />
    </View>
  );
}
