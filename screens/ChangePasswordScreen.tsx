import { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

import {
  updatePassword,
} from "firebase/auth";

import { auth } from "../services/firebase";

export default function ChangePasswordScreen() {
  const [senha, setSenha] = useState("");

  async function alterarSenha() {
    try {
      if (!auth.currentUser) return;

      await updatePassword(
        auth.currentUser,
        senha
      );

      Alert.alert(
        "Sucesso",
        "Senha alterada!"
      );

      setSenha("");
    } catch {
      Alert.alert(
        "Erro",
        "Faça login novamente para alterar a senha."
      );
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Alterar Senha
      </Text>

      <TextInput
        placeholder="Nova senha"
        placeholderTextColor="#999"
        secureTextEntry
        style={styles.input}
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={alterarSenha}
      >
        <Text style={styles.buttonText}>
          Salvar nova senha
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 20,
  },

  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 30,
  },

  input: {
    backgroundColor: "#1e1e1e",
    color: "#fff",
    padding: 16,
    borderRadius: 14,
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#4f46e5",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});