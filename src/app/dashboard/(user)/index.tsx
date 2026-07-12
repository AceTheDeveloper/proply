import { Text } from "@/components/ui/text";
import NearbyPropertyCard from "@/components/user/dashboard/NearbyPropertyCard";
import RecommendedPropertyCard from "@/components/user/dashboard/RecommendedPropertyCard";
import Header from "@/components/user/Header";
import { RECOMMENDED_PROPERTIES } from "@/sample_data/RecommendedProperty";
import { useAuth } from "@clerk/clerk-expo";
import { Link } from "expo-router";
import { Search, Settings2 } from "lucide-react-native";
import {
  FlatList,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const TABS = [
  { icon: require("@/assets/icons/house-icon.png"), label: "House" },
  { icon: require("@/assets/icons/villa-icon.png"), label: "Villa" },
  { icon: require("@/assets/icons/apartment-icon.png"), label: "Apartment" },
  { icon: require("@/assets/icons/bungalow-icon.png"), label: "Bungalow" },
];

export default function Index() {
  const { signOut } = useAuth();

  return (
    <SafeAreaView className="bg-white/5 flex-1" edges={["top"]}>
      <ScrollView className="flex-1" contentContainerClassName="pb-5">
        <View className="flex-1">
          <Header />

          <View className="px-4 flex-1">
            {/* Search bar and filters */}
            <View className="flex flex-row items-center justify-center gap-2">
              <View className="bg-brand-muted/5 rounded-md flex-row items-center px-3 flex-1 overflow-hidden">
                <Search size={20} color="#236BFE" />
                <TextInput
                  className="text-black placeholder:text-brand-muted font-sans flex-1 ml-2 py-3"
                  placeholder="Search"
                />
              </View>

              <TouchableOpacity
                className="bg-brand-primary p-[10px] rounded-md"
                onPress={() => {
                  /* open filter dropdown */
                }}
              >
                <Settings2 size={20} color="#ffffff" />
              </TouchableOpacity>
            </View>

            {/* Tabs */}
            <View className="flex-row gap- items-center justify-between mt-4">
              {TABS.map((item, index) => (
                <TouchableOpacity key={index}>
                  <View className="items-center bg-brand-muted/10 p-5 rounded-full">
                    <Image source={item.icon} className="size-10" />
                  </View>

                  <Text className="font-sans text-center text-xs mt-1">
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View className="mt-6 flex-1">
              {/* Recommended Properties */}

              <View className="flex-row items-center justify-between">
                <Text className="text-lg font-sans">Recommended Property</Text>
                <Link href={"/"}>
                  <Text className="text-brand-primary font-sans">See all</Text>
                </Link>
              </View>

              {/* Recommended Property Cards */}
              <View className="mt-4">
                <FlatList
                  data={RECOMMENDED_PROPERTIES}
                  horizontal
                  contentContainerClassName="gap-3"
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(item, index) => index.toString()}
                  renderItem={({ item }) => (
                    <RecommendedPropertyCard {...item} />
                  )}
                />
              </View>

              <View className="mt-4">
                <View className="flex-row items-center justify-between">
                  <Text className="text-lg font-sans">Nearby Properties</Text>
                  <Link href={"/"}>
                    <Text className="text-brand-primary font-sans">
                      See all
                    </Text>
                  </Link>
                </View>

                <View className="mt-4 gap-3">
                  {RECOMMENDED_PROPERTIES.map((item, index) => (
                    <NearbyPropertyCard key={index} {...item} />
                  ))}
                </View>
              </View>
            </View>
          </View>

          <TouchableOpacity onPress={() => signOut()}>
            <Text>Sign Me out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
