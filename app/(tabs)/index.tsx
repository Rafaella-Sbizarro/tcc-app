import React, { useEffect, useState } from "react";
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { db } from "../../src/firebase"; // 👈 atenção ao caminho!
import { ref, push, onValue, remove, update } from "firebase/database";

type Task = {
  id: string;
  text: string;
  done?: boolean;
};


export default function Home() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

  

  useEffect(() => {
    const tasksRef = ref(db, "tasks");
    const unsub = onValue(tasksRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list: Task[] = Object.keys(data).map((id) => ({
          id,
          ...data[id],
        }));
        setTasks(list);
      } else {
        setTasks([]);
      }
    });
    return () => unsub();
  }, []);
  

  const addTask = () => {
    if (!task.trim()) return;
    push(ref(db, "tasks"), { text: task, done: false });
    setTask("");
  };

  const deleteTask = (id: string) => remove(ref(db, `tasks/${id}`));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📋 CRUD Firebase + Expo</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite uma tarefa..."
        value={task}
        onChangeText={setTask}
      />
      <TouchableOpacity style={styles.addBtn} onPress={addTask}>
        <Text style={styles.addTxt}>Adicionar</Text>
      </TouchableOpacity>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.task}>
            <Text>{item.text}</Text>
            <TouchableOpacity onPress={() => deleteTask(item.id)}>
              <Text style={styles.deleteTxt}>❌</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 10, borderRadius: 8 },
  addBtn: { backgroundColor: "#38bdf8", padding: 12, borderRadius: 8, alignItems: "center" },
  addTxt: { color: "#fff", fontWeight: "bold" },
  task: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    backgroundColor: "#f5f5f5",
    marginTop: 5,
    borderRadius: 8,
  },
  deleteTxt: { color: "red" },
});
