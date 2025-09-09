import { db } from "./src/firebase";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
  StatusBar,
} from "react-native";
import { db } from "./src/firebase";
import { ref, push, onValue, remove, update } from "firebase/database";

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Ler em tempo real
  useEffect(() => {
    const tasksRef = ref(db, "tasks");
    const unsub = onValue(
      tasksRef,
      (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const list = Object.keys(data)
            .map((id) => ({ id, ...data[id] }))
            .sort((a, b) => b.createdAt - a.createdAt);
          setTasks(list);
        } else {
          setTasks([]);
        }
        setLoading(false);
      },
      (error) => {
        console.error("Erro ao ler:", error);
        Alert.alert("Erro", "Falha ao ler dados do Firebase.");
        setLoading(false);
      }
    );
    return () => unsub(); // limpa o listener
  }, []);

  const addTask = async () => {
    const text = task.trim();
    if (!text) return;
    try {
      await push(ref(db, "tasks"), {
        text,
        done: false,
        createdAt: Date.now(),
      });
      setTask("");
    } catch (e) {
      console.error(e);
      Alert.alert("Erro", "Não foi possível adicionar a tarefa.");
    }
  };

  const toggleDone = async (id, current) => {
    try {
      await update(ref(db, `tasks/${id}`), { done: !current });
    } catch (e) {
      console.error(e);
      Alert.alert("Erro", "Não foi possível atualizar a tarefa.");
    }
  };

  const deleteTask = async (id) => {
    try {
      await remove(ref(db, `tasks/${id}`));
    } catch (e) {
      console.error(e);
      Alert.alert("Erro", "Não foi possível excluir a tarefa.");
    }
  };

  const renderItem = ({ item }) => (
    <View style={[styles.card, item.done && styles.cardDone]}>
      <TouchableOpacity onPress={() => toggleDone(item.id, item.done)} style={styles.left}>
        <View style={[styles.checkbox, item.done && styles.checkboxChecked]} />
        <Text style={[styles.text, item.done && styles.textDone]}>{item.text}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => deleteTask(item.id)} style={styles.deleteBtn}>
        <Text style={styles.deleteTxt}>Excluir</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>📋 CRUD • Expo + Firebase (RTDB)</Text>

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Digite a tarefa..."
          value={task}
          onChangeText={setTask}
          returnKeyType="done"
          onSubmitEditing={addTask}
        />
        <TouchableOpacity style={styles.addBtn} onPress={addTask}>
          <Text style={styles.addTxt}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <Text style={styles.loading}>Carregando…</Text>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 24 }}
          ListEmptyComponent={<Text style={styles.empty}>Nenhuma tarefa ainda.</Text>}
        />
      )}

      <Text style={styles.tip}>
        Toque no quadradinho para marcar como feito. Segure o ritmo! 🚀
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? (StatusBar.currentHeight || 24) : 24,
    paddingHorizontal: 16,
    backgroundColor: "#0f172a", // azul-escuro (fundo elegante)
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#e2e8f0",
    textAlign: "center",
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    backgroundColor: "#1e293b",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: "#e2e8f0",
    borderWidth: 1,
    borderColor: "#334155",
  },
  addBtn: {
    backgroundColor: "#38bdf8",
    borderRadius: 12,
    paddingHorizontal: 14,
    justifyContent: "center",
  },
  addTxt: { fontWeight: "700", color: "#0c4a6e" },
  loading: { color: "#94a3b8", textAlign: "center", marginTop: 12 },
  empty: { color: "#94a3b8", textAlign: "center", marginTop: 20 },
  card: {
    backgroundColor: "#111827",
    borderRadius: 14,
    padding: 12,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: "#1f2937",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardDone: { opacity: 0.7 },
  left: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1 },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#38bdf8",
  },
  checkboxChecked: { backgroundColor: "#38bdf8" },
  text: { color: "#e5e7eb", fontSize: 16, flexShrink: 1 },
  textDone: { textDecorationLine: "line-through", color: "#9ca3af" },
  deleteBtn: {
    marginLeft: 12,
    backgroundColor: "#ef4444",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  deleteTxt: { color: "#fff", fontWeight: "700" },
  tip: { color: "#94a3b8", textAlign: "center", marginTop: 8, fontSize: 12 },
});
