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

  if (!isLoaded)
    return (
      <View className="flex-1 items-center justify-center ">
        <ActivityIndicator className="text-brand-primary" size={"large"} />
      </View>
    );

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.replace("/(auth)/Signin");
    }
  }, [isLoaded, isSignedIn]);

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
