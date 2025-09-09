import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, TextStyle, ViewStyle, Alert } from "react-native";
import { auth } from "../../src/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "expo-router";
  

export default function Register() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      Alert.alert("Sucesso", "Conta criada!");
      router.replace("/home");
    } catch (error: any) {
      Alert.alert("Erro", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 Cadastro</Text>

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.btn} onPress={handleRegister}>
        <Text style={styles.btnTxt}>Criar conta</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/auth/login")}>
        <Text style={styles.link}>Já tem conta? Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles: {
    container: ViewStyle;
    title: TextStyle;
    input: TextStyle;
    btn: ViewStyle;
    btnTxt: TextStyle;
    link: TextStyle;
  } = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#0f172a" },
    title: { fontSize: 26, fontWeight: "bold", textAlign: "center", marginBottom: 30, color: "#fff" },
    input: { borderWidth: 1, borderColor: "#334155", padding: 12, marginBottom: 12, borderRadius: 10, backgroundColor: "#1e293b", color: "#fff" },
    btn: { backgroundColor: "#38bdf8", padding: 14, borderRadius: 10, marginTop: 10, alignItems: "center" },
    btnTxt: { color: "#fff", fontWeight: "bold", textAlign: "center" },
    link: { color: "#38bdf8", textAlign: "center", marginTop: 12 },
  });
  

