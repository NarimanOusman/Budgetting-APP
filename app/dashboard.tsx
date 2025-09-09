// /app/dashboard.js
import logo from "@/assets/images/logo.png";
import profile from "@/assets/images/profile_image.png";
import styles from "@/assets/styles/style.dashboard";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const Dashboard = () => {
  const { top, bottom } = useSafeAreaInsets();

  // Animation values
  const titleY = useRef(new Animated.Value(-20)).current; // Start above
  const subtitleX = useRef(new Animated.Value(30)).current; // Start from right

  useEffect(() => {
    // Slide in title (from top)
    Animated.timing(titleY, {
      toValue: 0,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Slide in subtitle (from right) with slight delay
    Animated.timing(subtitleX, {
      toValue: 0,
      duration: 700,
      delay: 100,
      useNativeDriver: true,
    }).start();
  }, []);
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View
      style={[styles.container, { paddingTop: top, paddingBottom: bottom }]}
    >
      {/* Header with Logo & Profile */}
      <View style={styles.dashtop}>
        <Image source={logo} style={styles.logo} />
        <Image source={profile} style={styles.profile} />
      </View>

      {/* Animated Title */}
      <Animated.View style={{ transform: [{ translateY: titleY }] }}>
        <Text style={styles.title}>Welcome to Dashboard.</Text>
      </Animated.View>

      {/* Animated Subtitle */}
      <Animated.View style={{ transform: [{ translateX: subtitleX }] }}>
        <Text style={styles.subtitle}>
          Track your income and expenses with ease.
        </Text>
      </Animated.View>
      <ScrollView style={styles.scroll}>
        <View style={styles.container2}>
          <View>
            <Text style={styles.balance}>Total balance: $2000</Text>
            <Text style={styles.expenses}>Total expenses: $23000</Text>
            <Text style={styles.income}>Total income: $56000</Text>
          </View>

          <View>
            <TouchableOpacity
              style={styles.floatingButton}
              onPress={() => setModalVisible(true)}
            >
              <Text style={styles.plus}>+</Text>
            </TouchableOpacity>

            {/* Modal */}
            <Modal
              transparent={true}
              visible={modalVisible}
              animationType="fade"
              onRequestClose={() => setModalVisible(false)}
            >
              <View style={styles.modalOverlay}>
                <View style={styles.modalBox}>
                  <Text style={styles.modalTitle}>Add Record</Text>

                  <TouchableOpacity
                    style={[
                      styles.actionButton,
                      { backgroundColor: "#4CAF50" },
                    ]}
                    onPress={() => {
                      setModalVisible(false);
                      // Navigate to Add Income form here
                    }}
                  >
                    <Text style={styles.actionText}>Add Income</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.actionButton,
                      { backgroundColor: "#F44336" },
                    ]}
                    onPress={() => {
                      setModalVisible(false);
                      // Navigate to Add Expense form here
                    }}
                  >
                    <Text style={styles.actionText}>Add Expense</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => setModalVisible(false)}
                    style={styles.cancelButton}
                  >
                    <Text style={styles.cancelText}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Modal>
          </View>
        </View>
        <View style={styles.container3}>
          <Text style={styles.heading}>Recent Record</Text>

          <View style={styles.recordCard}>
            <View>
              <Text style={styles.titlee}> Shopping</Text>
              <Text style={styles.date}>10 July 2023</Text>
            </View>
            <Text style={styles.amount}>$123</Text>
          </View>
          <View style={styles.recordCard}>
            <View>
              <Text style={styles.titlee}> Shopping</Text>
              <Text style={styles.date}>10 July 2023</Text>
            </View>
            <Text style={styles.amount}>$123</Text>
          </View>
          <View style={styles.recordCard}>
            <View>
              <Text style={styles.titlee}> Shopping</Text>
              <Text style={styles.date}>10 July 2023</Text>
            </View>
            <Text style={styles.amount}>$123</Text>
          </View>
          <View style={styles.recordCard}>
            <View>
              <Text style={styles.titlee}> Shopping</Text>
              <Text style={styles.date}>10 July 2023</Text>
            </View>
            <Text style={styles.amount}>$123</Text>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.viewbtn,
              pressed && styles.viewbtnPressed, // apply style when pressed
            ]}
          >
            <Text style={styles.viewtext}>View All</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
};

export default Dashboard;
