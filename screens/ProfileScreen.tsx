import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
  ScrollView,
} from "react-native";

import {
  useEffect,
  useState,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  auth,
} from "../services/firebase";

import {
  updatePassword,
} from "firebase/auth";

export default function ProfileScreen() {
  const usuario =
    auth.currentUser;

  const [foto, setFoto] =
    useState("");

  const [novaSenha,
    setNovaSenha] =
    useState("");

  const [
    confirmarSenha,
    setConfirmarSenha,
  ] = useState("");

  useEffect(() => {
    async function carregarFoto() {
      if (usuario?.uid) {
        const fotoSalva =
          await AsyncStorage.getItem(
            `foto-${usuario.uid}`
          );

        if (fotoSalva) {
          setFoto(fotoSalva);
        }
      }
    }

    carregarFoto();
  }, []);

  async function alterarSenha() {
    if (!novaSenha ||
        !confirmarSenha) {
      return Alert.alert(
        "Erro",
        "Preencha todos os campos."
      );
    }

    if (
      novaSenha !== confirmarSenha
    ) {
      return Alert.alert(
        "Erro",
        "As senhas não coincidem."
      );
    }

    if (novaSenha.length < 6) {
      return Alert.alert(
        "Erro",
        "A senha precisa ter no mínimo 6 caracteres."
      );
    }

    try {
      if (usuario) {
        await updatePassword(
          usuario,
          novaSenha
        );

        setNovaSenha("");
        setConfirmarSenha("");

        Alert.alert(
          "Sucesso",
          "Senha alterada!"
        );
      }
    } catch (error) {
      Alert.alert(
        "Erro",
        "Faça login novamente para alterar a senha."
      );
    }
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        paddingBottom: 50,
      }}
      showsVerticalScrollIndicator={
        false
      }
    >
      <Text style={styles.title}>
        Meu Perfil
      </Text>

      <View style={styles.profileCard}>
        {foto ? (
          <Image
            source={{ uri: foto }}
            style={styles.avatar}
          />
        ) : (
          <View style={styles.avatar}>
            <Text
              style={
                styles.avatarText
              }
            >
              {usuario?.email
                ?.charAt(0)
                .toUpperCase()}
            </Text>
          </View>
        )}

        <Text style={styles.email}>
          {usuario?.email}
        </Text>

        <Text style={styles.subtext}>
          Conta conectada
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Alterar senha
        </Text>

        <TextInput
          placeholder="Nova senha"
          placeholderTextColor="#888"
          secureTextEntry
          style={styles.input}
          value={novaSenha}
          onChangeText={
            setNovaSenha
          }
        />

        <TextInput
          placeholder="Confirmar senha"
          placeholderTextColor="#888"
          secureTextEntry
          style={styles.input}
          value={confirmarSenha}
          onChangeText={
            setConfirmarSenha
          }
        />

        <TouchableOpacity
          style={styles.saveButton}
          onPress={
            alterarSenha
          }
        >
          <Text
            style={
              styles.buttonText
            }
          >
            Salvar nova senha
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() =>
          auth.signOut()
        }
      >
        <Text style={styles.buttonText}>
          Sair da conta
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#121212",
      padding: 20,
    },

    title: {
      color: "#fff",
      fontSize: 34,
      fontWeight: "bold",
      marginBottom: 25,
    },

    profileCard: {
      backgroundColor:
        "#1e1e1e",
      borderRadius: 24,
      padding: 25,
      alignItems: "center",
      marginBottom: 25,
    },

    avatar: {
      width: 120,
      height: 120,
      borderRadius: 60,
      backgroundColor:
        "#4f46e5",
      justifyContent:
        "center",
      alignItems: "center",
      marginBottom: 20,
    },

    avatarText: {
      color: "#fff",
      fontSize: 40,
      fontWeight: "bold",
    },

    email: {
      color: "#fff",
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 5,
      textAlign: "center",
    },

    subtext: {
      color: "#888",
      fontSize: 14,
    },

    card: {
      backgroundColor:
        "#1e1e1e",
      borderRadius: 20,
      padding: 20,
      marginBottom: 20,
    },

    sectionTitle: {
      color: "#fff",
      fontSize: 22,
      fontWeight: "bold",
      marginBottom: 20,
    },

    input: {
      backgroundColor:
        "#121212",
      color: "#fff",
      padding: 16,
      borderRadius: 14,
      marginBottom: 15,
      fontSize: 16,
    },

    saveButton: {
      backgroundColor:
        "#4f46e5",
      padding: 16,
      borderRadius: 14,
      alignItems: "center",
    },

    logoutButton: {
      backgroundColor:
        "#ef4444",
      padding: 16,
      borderRadius: 14,
      alignItems: "center",
    },

    buttonText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "bold",
    },
  });