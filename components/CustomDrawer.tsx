import {
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";

import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  useEffect,
  useState,
} from "react";

import { auth } from "../services/firebase";

export default function CustomDrawer(
  props: any
) {
  const usuario =
    auth.currentUser;

  const [foto, setFoto] =
    useState("");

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

  return (
    <View style={styles.container}>
      <DrawerContentScrollView
        {...props}
      >
        <View style={styles.header}>
          {foto ? (
            <Image
              source={{
                uri: foto,
              }}
              style={styles.avatar}
            />
          ) : (
            <View
              style={
                styles.avatar
              }
            >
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
        </View>

        <DrawerItemList
          {...props}
        />
      </DrawerContentScrollView>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() =>
          auth.signOut()
        }
      >
        <Text style={styles.logoutText}>
          Sair da conta
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#121212",
    },

    header: {
      padding: 20,
      marginBottom: 10,
      borderBottomWidth: 1,
      borderBottomColor:
        "#27272a",
      alignItems: "center",
    },

    avatar: {
      width: 90,
      height: 90,
      borderRadius: 45,
      backgroundColor:
        "#4f46e5",
      justifyContent:
        "center",
      alignItems: "center",
      marginBottom: 15,
    },

    avatarText: {
      color: "#fff",
      fontSize: 30,
      fontWeight: "bold",
    },

    email: {
      color: "#fff",
      fontSize: 15,
      textAlign: "center",
    },

    logoutButton: {
      padding: 20,
      borderTopWidth: 1,
      borderTopColor:
        "#27272a",
    },

    logoutText: {
      color: "#ef4444",
      fontSize: 16,
      fontWeight: "bold",
      textAlign: "center",
    },
  });