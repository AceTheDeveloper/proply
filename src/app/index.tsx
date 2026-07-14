// app/index.tsx

import { useAuth } from "@clerk/clerk-expo";
import { Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const { signOut } = useAuth();

  return (
    <View className="flex-1 items-center justify-center">
      <TouchableOpacity onPress={() => signOut()}>
        <Text>Sign me Out</Text>
      </TouchableOpacity>
    </View>
  );
}
