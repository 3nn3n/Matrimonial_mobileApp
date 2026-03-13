import { Stack } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { View } from "react-native";
import Header from "../components/header";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
        <Header />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
        </Stack>
    </SafeAreaProvider>
  );
}