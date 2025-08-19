import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";
import TodoItem from "../components/TodoItem";

export default function TodoScreen() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Thêm mới hoặc cập nhật
  const handleAddOrUpdate = () => {
    if (!text.trim()) {
      Alert.alert("Thông báo", "Vui lòng nhập công việc!");
      return;
    }

    if (editingId !== null) {
      setTodos((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...item, title: text } : item
        )
      );
      setEditingId(null);
    } else {
      setTodos((prev) => [...prev, { id: Date.now().toString(), title: text }]);
    }

    setText("");
  };

  // Sửa công việc
  const handleEdit = (id) => {
    const todo = todos.find((item) => item.id === id);
    if (todo) {
      setText(todo.title);
      setEditingId(id);
    }
  };

  // Xóa công việc
  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}> Todo List</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nhập công việc..."
          value={text}
          onChangeText={setText}
        />
        <Button
          title={editingId ? "Cập nhật" : "Thêm"}
          onPress={handleAddOrUpdate}
        />
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TodoItem item={item} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 15,
    alignItems: "center",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginRight: 10,
    borderRadius: 5,
  },
});
