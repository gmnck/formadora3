import { useEffect, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { auth, db } from "../services/firebase";

import { Ionicons } from "@expo/vector-icons";

interface Categoria {
  id: string;
  nome: string;
}

export default function CategoriesScreen() {
  const [nomeCategoria, setNomeCategoria] =
    useState("");

  const [categorias, setCategorias] =
    useState<Categoria[]>([]);

  async function carregarCategorias() {
    try {
      const uid = auth.currentUser?.uid;

      if (!uid) return;

      const q = query(
        collection(db, "categorias"),
        where("uid", "==", uid)
      );

      const querySnapshot =
        await getDocs(q);

      const lista: Categoria[] = [];

      querySnapshot.forEach((docItem) => {
        lista.push({
          id: docItem.id,
          ...docItem.data(),
        } as Categoria);
      });

      setCategorias(lista);
    } catch (error) {
      console.log(error);
    }
  }

  async function adicionarCategoria() {
    try {
      const uid = auth.currentUser?.uid;

      if (!uid) return;

      if (!nomeCategoria.trim()) {
        Alert.alert(
          "Erro",
          "Digite uma categoria."
        );

        return;
      }

      await addDoc(
        collection(db, "categorias"),
        {
          nome: nomeCategoria,
          uid,
        }
      );

      setNomeCategoria("");

      carregarCategorias();
    } catch (error) {
      console.log(error);

      Alert.alert(
        "Erro",
        "Não foi possível criar categoria."
      );
    }
  }

  async function excluirCategoria(
    id: string
  ) {
    Alert.alert(
      "Excluir",
      "Deseja excluir essa categoria?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteDoc(
                doc(
                  db,
                  "categorias",
                  id
                )
              );

              carregarCategorias();
            } catch (error) {
              console.log(error);
            }
          },
        },
      ]
    );
  }

  useEffect(() => {
    carregarCategorias();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Categorias
      </Text>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Nova categoria"
          placeholderTextColor="#888"
          style={styles.input}
          value={nomeCategoria}
          onChangeText={
            setNomeCategoria
          }
        />

        <TouchableOpacity
          style={styles.button}
          onPress={
            adicionarCategoria
          }
        >
          <Ionicons
            name="add"
            size={24}
            color="#fff"
          />
        </TouchableOpacity>
      </View>

      <FlatList
        data={categorias}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={
          false
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View
              style={styles.cardLeft}
            >
              <View
                style={styles.icon}
              >
                <Ionicons
                  name="pricetag"
                  size={18}
                  color="#fff"
                />
              </View>

              <Text
                style={styles.nome}
              >
                {item.nome}
              </Text>
            </View>

            <TouchableOpacity
              onPress={() =>
                excluirCategoria(
                  item.id
                )
              }
            >
              <Ionicons
                name="trash"
                size={22}
                color="#ef4444"
              />
            </TouchableOpacity>
          </View>
        )}
      />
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
    marginBottom: 25,
  },

  inputContainer: {
    flexDirection: "row",
    marginBottom: 20,
    gap: 10,
  },

  input: {
    flex: 1,
    backgroundColor: "#1e1e1e",
    borderRadius: 14,
    padding: 16,
    color: "#fff",
    fontSize: 16,
  },

  button: {
    width: 58,
    height: 58,
    backgroundColor: "#4f46e5",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    backgroundColor: "#1e1e1e",
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  icon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#4f46e5",

    justifyContent: "center",
    alignItems: "center",

    marginRight: 12,
  },

  nome: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },
});