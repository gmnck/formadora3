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
  signInWithEmailAndPassword,
} from "firebase/auth";

import { auth } from "../services/firebase";

import RegisterScreen from "./RegisterScreen";

export default function LoginScreen() {
  const [email, setEmail] = useState("");

  const [senha, setSenha] = useState("");

  const [mostrarCadastro, setMostrarCadastro] =
    useState(false);

  function traduzirErro(erro: string) {
    switch (erro) {
      case "Firebase: Error (auth/invalid-credential).":
        return "Email ou senha inválidos.";

      case "Firebase: Error (auth/user-not-found).":
        return "Usuário não encontrado.";

      case "Firebase: Error (auth/wrong-password).":
        return "Senha incorreta.";

      case "Firebase: Error (auth/invalid-email).":
        return "Email inválido.";

      default:
        return "Erro ao fazer login.";
    }
  }

  async function login() {
    try {
      await signInWithEmailAndPassword(
        auth,
        email,
        senha
      );
    } catch (error: any) {
      Alert.alert(
        "Erro",
        traduzirErro(error.message)
      );
    }
  }

  if (mostrarCadastro) {
    return (
      <RegisterScreen
        voltar={() =>
          setMostrarCadastro(false)
        }
      />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Login
      </Text>

      <TextInput
        placeholder="Email"
        placeholderTextColor="#999"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Senha"
        placeholderTextColor="#999"
        secureTextEntry
        style={styles.input}
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={login}
      >
        <Text style={styles.buttonText}>
          Entrar
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          setMostrarCadastro(true)
        }
      >
        <Text style={styles.link}>
          Não possui conta? Criar agora
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    justifyContent: "center",
    padding: 20,
  },

  title: {
    color: "#fff",
    fontSize: 38,
    fontWeight: "bold",
    marginBottom: 40,
    textAlign: "center",
  },

  input: {
    backgroundColor: "#1e1e1e",
    color: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 16,
  },

  button: {
    backgroundColor: "#4f46e5",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  link: {
    color: "#60a5fa",
    textAlign: "center",
    fontSize: 16,
  },
});