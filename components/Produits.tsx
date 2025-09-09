import styles from "@/assets/styles/style.welcomeScreen";
import Produit from "@/content/produit";
import React from "react";
import { Image, ScrollView, Text, View } from "react-native";

type Props = {};

const ProduitsList = (props: Props) => {
  return (
    <ScrollView style={styles.list}>
      {Produit.map((item, index) => (
        <View key={index} style={styles.flexProduits}>
          <Image src={item.image_url} style={styles.imageProduits} />
          <View>
            <Text style={styles.category}>{item.category_id}</Text>
            <Text style={styles.title}>{item.name}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

export default ProduitsList;
