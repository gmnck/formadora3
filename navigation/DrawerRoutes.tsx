import {
  createDrawerNavigator,
} from "@react-navigation/drawer";

import {
  Ionicons,
} from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";

import ProfileScreen from "../screens/ProfileScreen";

import CategoriesScreen from "../screens/CategoriesScreen";

import CustomDrawer from "../components/CustomDrawer";

const Drawer =
  createDrawerNavigator();

export default function DrawerRoutes() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => (
        <CustomDrawer
          {...props}
        />
      )}

      screenOptions={{
        headerStyle: {
          backgroundColor:
            "#121212",
        },

        headerTintColor:
          "#fff",

        drawerStyle: {
          backgroundColor:
            "#1e1e1e",
        },

        drawerLabelStyle: {
          color: "#fff",
          fontSize: 16,
        },

      }}
    >
      <Drawer.Screen
        name="Início"
        component={HomeScreen}
        options={{
          drawerIcon: ({
            color,
            size,
          }: any) => (
            <Ionicons
              name="home"
              color={color}
              size={size}
            />
          ),
        }}
      />

      <Drawer.Screen
        name="Categorias"
        component={
          CategoriesScreen
        }
        options={{
          drawerIcon: ({
            color,
            size,
          }: any) => (
            <Ionicons
              name="grid"
              color={color}
              size={size}
            />
          ),
        }}
      />

      <Drawer.Screen
        name="Perfil"
        component={ProfileScreen}
        options={{
          drawerIcon: ({
            color,
            size,
          }: any) => (
            <Ionicons
              name="person"
              color={color}
              size={size}
            />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}