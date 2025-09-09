import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, TextStyle, ViewStyle, Alert } from "react-native";
import { auth } from "../src/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace("/auth/login");
    } catch (error: any) {
      Alert.alert("Erro", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Bem-vindo!</Text>

      <TouchableOpacity style={styles.btn} onPress={handleLogout}>
        <Text style={styles.btnTxt}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles: {
    container: ViewStyle;
    title: TextStyle;
    btn: ViewStyle;
    btnTxt: TextStyle;
  } = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0f172a" },
    title: { fontSize: 26, fontWeight: "bold", marginBottom: 30, color: "#fff" },
    btn: { backgroundColor: "#38bdf8", padding: 14, borderRadius: 10, marginTop: 10 },
    btnTxt: { color: "#fff", fontWeight: "bold", textAlign: "center" },
  });
  
 
