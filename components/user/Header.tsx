import { Ionicons } from "@expo/vector-icons";
import { MapPin } from "lucide-react-native";
import { View } from "react-native";
import { Text } from "../ui/text";

export default function Header() {
  return (
    <View>
      <View className="p-4 flex-row items-center justify-between">
        <View>
          <Text className="font-sans text-sm text-brand-muted">Location</Text>
          <View className="flex-row items-center justify-start gap-1">
            <MapPin color={"#236BFE"} size={20} />
            <Text className="font-semibold text-lg">
              Iloilo City, Philippines
            </Text>
          </View>
        </View>
        <View>
          {/* This is editable sooner */}
          <View className="bg-brand-light/10">
            <Ionicons name="notifications" size={20} color="black" />
          </View>
        </View>
      </View>
    </View>
  );
}
