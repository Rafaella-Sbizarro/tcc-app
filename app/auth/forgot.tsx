import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, TextStyle, ViewStyle, Alert } from "react-native";
import { auth } from "../../src/firebase";
import { sendPasswordResetEmail } from "firebase/auth";
import { useRouter } from "expo-router";

  

export default function Forgot() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  const handleReset = async () => {
    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert("Sucesso", "Verifique seu e-mail para redefinir a senha.");
      router.push("/auth/login");
    } catch (error: any) {
      Alert.alert("Erro", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔑 Esqueci minha senha</Text>

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TouchableOpacity style={styles.btn} onPress={handleReset}>
        <Text style={styles.btnTxt}>Redefinir senha</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/auth/login")}>
        <Text style={styles.link}>Voltar ao login</Text>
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

