import { useAuth } from "@clerk/clerk-expo";
import { router } from "expo-router";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded)
    return (
      <View className="flex-1 items-center justify-center ">
        <ActivityIndicator className="text-brand-primary" size={"large"} />
      </View>
    );

  if (!isSignedIn) router.replace("/(auth)/Signin");

  return (
    <View style={styles.container}>
      <Text>Hello Arwin</Text>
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
