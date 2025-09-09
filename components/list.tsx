import styles from "@/assets/styles/style.home";
import newList from "@/content/list";
import React from "react";
import { Image, ScrollView, Text, View } from "react-native";

type Props = {};

const ListComponent = (props: Props) => {
  return (
    <ScrollView>
      {newList.map((item, index) => (
        <View key={index} style={styles.transactionList}>
          <View style={styles.transactionIcon}>
            <Image src={item.image_url} style={styles.transactionIconImage} />
          </View>
          <View>
            <Text style={styles.transactionTitle}>{item.title}</Text>
            <Text style={styles.transactionDate}>{item.date}</Text>
          </View>
          <View>
            <Text style={styles.transactionAmount}>{item.price}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

export default ListComponent;
