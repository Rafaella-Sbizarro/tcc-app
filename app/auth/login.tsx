import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, TextStyle, ViewStyle, Alert } from "react-native";
import { auth, googleProvider } from "../../src/firebase";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { useRouter } from "expo-router";
  

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace("/home");
    } catch (error: any) {
      Alert.alert("Erro", error.message);
    }
  };

  const handleGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      router.replace("/home");
    } catch (error: any) {
      Alert.alert("Erro Google", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔐 Login</Text>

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

      <TouchableOpacity style={styles.btn} onPress={handleLogin}>
        <Text style={styles.btnTxt}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/auth/forgot")}>
        <Text style={styles.link}>Esqueci minha senha</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/auth/register")}>
        <Text style={styles.link}>Criar conta</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.googleBtn} onPress={handleGoogle}>
        <Text style={styles.btnTxt}>Entrar com Google</Text>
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
    googleBtn: ViewStyle;
  } = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#0f172a" },
    title: { fontSize: 26, fontWeight: "bold", textAlign: "center", marginBottom: 30, color: "#fff" },
    input: { borderWidth: 1, borderColor: "#334155", padding: 12, marginBottom: 12, borderRadius: 10, backgroundColor: "#1e293b", color: "#fff" },
    btn: { backgroundColor: "#38bdf8", padding: 14, borderRadius: 10, marginTop: 10, alignItems: "center" },
    googleBtn: { backgroundColor: "#ef4444", padding: 14, borderRadius: 10, marginTop: 20, alignItems: "center" },
    btnTxt: { color: "#fff", fontWeight: "bold", textAlign: "center" },
    link: { color: "#38bdf8", textAlign: "center", marginTop: 12 },
  });
  
  
