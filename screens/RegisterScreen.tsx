import { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
} from "react-native";

import * as ImagePicker from "expo-image-picker";

import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

import { auth } from "../services/firebase";

interface Props {
  voltar: () => void;
}

export default function RegisterScreen({
  voltar,
}: Props) {
  const [email, setEmail] = useState("");

  const [senha, setSenha] = useState("");

  const [imagem, setImagem] = useState("");

  function traduzirErro(erro: string) {
    switch (erro) {
      case "Firebase: Error (auth/email-already-in-use).":
        return "Esse email já está cadastrado.";

      case "Firebase: Error (auth/invalid-email).":
        return "Email inválido.";

      case "Firebase: Error (auth/weak-password).":
        return "A senha precisa ter pelo menos 6 caracteres.";

      default:
        return "Erro ao criar conta.";
    }
  }

  async function escolherImagem() {
    const permissao =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissao.granted) {
      Alert.alert(
        "Permissão necessária",
        "Permita acesso às fotos."
      );

      return;
    }

    const resultado =
      await ImagePicker.launchImageLibraryAsync({
        mediaTypes:
          ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });

    if (!resultado.canceled) {
      setImagem(resultado.assets[0].uri);
    }
  }

  async function cadastrar() {
    try {
      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          senha
        );

      if (imagem) {
        await updateProfile(
          userCredential.user,
          {
            photoURL: imagem,
          }
        );

        await AsyncStorage.setItem(
          `foto-${userCredential.user.uid}`,
          imagem
        );
      }

      Alert.alert(
        "Sucesso",
        "Conta criada!"
      );

      voltar();
    } catch (error: any) {
      Alert.alert(
        "Erro",
        traduzirErro(error.message)
      );
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Criar Conta
      </Text>

      <TouchableOpacity
        style={styles.avatarContainer}
        onPress={escolherImagem}
      >
        {imagem ? (
          <Image
            source={{ uri: imagem }}
            style={styles.avatar}
          />
        ) : (
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              +
            </Text>
          </View>
        )}

        <Text style={styles.fotoTexto}>
          Escolher foto
        </Text>
      </TouchableOpacity>

      <TextInput
        placeholder="Email"
        placeholderTextColor="#999"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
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
        onPress={cadastrar}
      >
        <Text style={styles.buttonText}>
          Criar conta
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={voltar}>
        <Text style={styles.link}>
          Já possui conta? Entrar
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
    marginBottom: 30,
    textAlign: "center",
  },

  avatarContainer: {
    alignItems: "center",
    marginBottom: 30,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#1e1e1e",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  avatarText: {
    color: "#fff",
    fontSize: 40,
    fontWeight: "bold",
  },

  fotoTexto: {
    color: "#60a5fa",
    fontSize: 16,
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
    backgroundColor: "#22c55e",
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