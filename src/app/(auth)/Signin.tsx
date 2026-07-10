import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Signin() {
  return (
    <SafeAreaView className="flex-1 bg-brand-white">
      <View className="flex-1 bg-brand-light items-center justify-between">
        <View>
          <Text>Sign In</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
