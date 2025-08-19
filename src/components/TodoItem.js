// components/TodoItem.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function TodoItem({ text }) {
  return (
    <View style={styles.item}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 15,
    marginVertical: 8,
    backgroundColor: "#f2f2f2",
    borderRadius: 5,
  },
  text: {
    fontSize: 18,
  },
});
