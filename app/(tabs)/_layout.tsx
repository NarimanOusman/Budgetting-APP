import AntDesign from "@expo/vector-icons/AntDesign";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Import your PNG icons

export default function TabsLayout() {
  const { top, bottom } = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, paddingTop: top, paddingBottom: bottom }}>
      <Tabs
        screenOptions={{
          tabBarShowLabel: false,
          headerShown: false,
          tabBarActiveTintColor: "#508200ff", // This won't affect icons now
          tabBarInactiveTintColor: "#000",
          tabBarStyle: {
            backgroundColor: "#F2F2F7",
            borderTopWidth: 1,
            borderTopColor: "#C7C7CC",
            height: 60,
            paddingBottom: 18,
            paddingTop: 5,
          },
          tabBarLabelStyle: {
            fontSize: 10,
          },
          tabBarItemStyle: {
            flex: 1,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ focused }) => (
              <View
                style={{
                  width: 40, // fixed width
                  height: 40, // fixed height
                  borderRadius: 12,
                  marginTop: 7,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: focused ? "#508200ff" : "#E5E5EA",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: focused ? 0.2 : 0,
                  shadowRadius: 3,
                  elevation: focused ? 4 : 0,
                }}
              >
                <Entypo
                  name="home"
                  size={22}
                  color={focused ? "white" : "black"}
                />
              </View>
            ),
          }}
        />

        <Tabs.Screen
          name="transaction"
          options={{
            title: "Trans",
            tabBarIcon: ({ focused }) => (
              <View
                style={{
                  marginTop: 7,
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: focused ? "#508200ff" : "#E5E5EA",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: focused ? 0.2 : 0,
                  shadowRadius: 3,
                  elevation: focused ? 4 : 0,
                }}
              >
                <FontAwesome6
                  name="money-bill-transfer"
                  size={20}
                  color={focused ? "white" : "black"}
                />
              </View>
            ),
          }}
        />

        <Tabs.Screen
          name="create"
          options={{
            title: "Create",
            tabBarIcon: ({ focused }) => (
              <View
                style={{
                  marginTop: 7,
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: focused ? "#508200ff" : "#E5E5EA",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: focused ? 0.2 : 0,
                  shadowRadius: 3,
                  elevation: focused ? 4 : 0,
                }}
              >
                <AntDesign
                  name="plussquare"
                  size={22}
                  color={focused ? "white" : "black"}
                />
              </View>
            ),
          }}
        />

        <Tabs.Screen
          name="chart"
          options={{
            title: "Chart",
            tabBarIcon: ({ focused }) => (
              <View
                style={{
                  marginTop: 7,
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: focused ? "#508200ff" : "#E5E5EA",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: focused ? 0.2 : 0,
                  shadowRadius: 3,
                  elevation: focused ? 4 : 0,
                }}
              >
                <FontAwesome
                  name="pie-chart"
                  size={22}
                  color={focused ? "white" : "black"}
                />
              </View>
            ),
          }}
        />

        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ focused }) => (
              <View
                style={{
                  marginTop: 7,
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: focused ? "#508200ff" : "#E5E5EA",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: focused ? 0.2 : 0,
                  shadowRadius: 3,
                  elevation: focused ? 4 : 0,
                }}
              >
                <FontAwesome5
                  name="user-alt"
                  size={20}
                  color={focused ? "white" : "black"}
                />
              </View>
            ),
          }}
        />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 29,
    height: 29,
    // No tintColor → keeps original PNG color
    resizeMode: "contain", // Ensures full image is visible
  },
});
