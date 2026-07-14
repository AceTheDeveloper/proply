import AuthProvider from "@/contexts/AuthContext";
import { ClerkProvider } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { PortalHost } from "@rn-primitives/portal";
import { Stack } from "expo-router";
import { View } from "react-native";
import "../../global.css";

const publishedKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return <View className="flex-1 bg-brand-primary"></View>;
  }

  console.log("Helloo");
  return (
    <ClerkProvider publishableKey={publishedKey} tokenCache={tokenCache}>
      <AuthProvider>
        <Stack screenOptions={{ headerShown: false, animation: "fade" }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)/Signin" />
          <Stack.Screen name="(auth)/Signup" />
          <Stack.Screen name="onboarding/index" />
          <Stack.Screen name="dashboard/(user)" />
        </Stack>
        <PortalHost />
      </AuthProvider>
    </ClerkProvider>
  );
}
