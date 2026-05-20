import { NavigationContainer } from "@react-navigation/native";

import {
  onAuthStateChanged,
  User,
} from "firebase/auth";

import { useEffect, useState } from "react";

import LoginScreen from "./screens/LoginScreen";

import DrawerRoutes from "./navigation/DrawerRoutes";

import { auth } from "./services/firebase";

export default function App() {
  const [usuario, setUsuario] =
    useState<User | null>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const unsubscribe =
      onAuthStateChanged(auth, (user) => {
        setUsuario(user);
        setLoading(false);
      });

    return unsubscribe;
  }, []);

  if (loading) {
    return null;
  }

  return (
    <NavigationContainer>
      {usuario ? (
        <DrawerRoutes />
      ) : (
        <LoginScreen />
      )}
    </NavigationContainer>
  );
}