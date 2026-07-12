import { Card, CardContent } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { PropertyType } from "@/types/PropertyType";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { MapPin, PhilippinePeso } from "lucide-react-native";
import { useState } from "react";
import { Image, Pressable, View } from "react-native";

export default function NearbyPropertyCard(props: PropertyType) {
  const [isLiked, setIsLiked] = useState(props.isLike);

  return (
    <Card className="shadow-xs! border border-none! overflow-hidden gap-0 p-2 w-full flex-row">
      <View className="relative rounded-sm overflow-hidden">
        <Image
          source={{ uri: props.image_url }}
          className="w-[110px] h-[110px]"
        />

        <View className="absolute right-1.5 top-1.5">
          <Pressable onPress={() => setIsLiked((prev) => !prev)} hitSlop={8}>
            <View className="bg-brand-light/90 size-7 rounded-full items-center justify-center">
              <FontAwesome
                name={isLiked ? "heart" : "heart-o"}
                size={14}
                color="#236BFE"
              />
            </View>
          </Pressable>
        </View>
      </View>

      <CardContent className="p-0 flex-1 ml-3 justify-center">
        <View>
          {/* Tags and Ratings */}
          <View className="flex-row items-center justify-between">
            <View className="bg-brand-muted/5 px-2 py-1 rounded-md">
              <Text className="text-xs font-semibold text-brand-primary">
                {props.tags}
              </Text>
            </View>

            <View className="flex-row items-center gap-1">
              <FontAwesome name="star" size={12} color="#f59e0b" />
              <Text className="text-xs font-sans text-brand-secondary/50">
                {props.ratings.toFixed(1)}
              </Text>
            </View>
          </View>

          {/* Property Description */}
          <View className="mt-2">
            <Text numberOfLines={1} className="font-sans font-medium text-base">
              {props.property_name}
            </Text>

            <View className="flex-row items-center gap-1 mt-1">
              <MapPin color="#236BFE" size={14} />
              <Text
                numberOfLines={1}
                className="text-xs text-brand-muted flex-1 font-sans"
              >
                {props.location}
              </Text>
            </View>

            <View className="flex-row items-center mt-1.5">
              <PhilippinePeso color="#236BFE" size={16} />
              <Text className="text-base font-semibold text-brand-primary ml-0.5">
                {props.price.toLocaleString("en-PH")}
              </Text>
              <Text className="font-medium text-xs text-brand-muted ml-1">
                /month
              </Text>
            </View>
          </View>
        </View>
      </CardContent>
    </Card>
  );
}
