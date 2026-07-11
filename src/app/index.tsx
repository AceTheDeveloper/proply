import { useAuth } from "@clerk/clerk-expo";
import { router } from "expo-router";
import { useEffect } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  const { isLoaded, isSignedIn, signOut } = useAuth();

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.replace("/(auth)/Signin");
    }
  }, [isLoaded, isSignedIn]);

  if (!isLoaded) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator className="text-brand-primary" size="large" />
      </View>
    );
  }

  if (!isSignedIn) {
    // avoid flashing the signed-in UI while the redirect effect runs
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator className="text-brand-primary" size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => signOut()}>
        <Text>Sign me out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
