import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function TodoItem({ item, onEdit, onDelete }) {
  return (
    <View style={styles.item}>
      <Text style={styles.text}>{item.title}</Text>
      <View style={styles.buttons}>
        <Button title="sửa" onPress={() => onEdit(item.id)} />
        <Button title="Xóa" onPress={() => onDelete(item.id)} color="red" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    marginVertical: 6,
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  text: {
    fontSize: 16,
    flex: 1,
  },
  buttons: {
    flexDirection: "row",
    gap: 5,
  },
});
