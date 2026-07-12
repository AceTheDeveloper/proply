import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { isClerkAPIResponseError, useUser } from "@clerk/clerk-expo";
import { router } from "expo-router";
import { Pencil } from "lucide-react-native";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type onBoardingPayload = {
  name: string;
  phone_number: string;
};

type GenderOption = { value: string; label: string };

const GENDER_OPTIONS: GenderOption[] = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "prefer_not_to_say", label: "Prefer not to say" },
];

export default function Onboarding() {
  const { user } = useUser();

  const [gender, setGender] = useState<GenderOption | undefined>(
    GENDER_OPTIONS[0],
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [error, setError] = useState<string | null>(null);

  console.log(user?.unsafeMetadata);

  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<onBoardingPayload>({
    defaultValues: {
      name: user?.unsafeMetadata?.name as string,
      phone_number: "",
    },
  });

  async function onSubmit(data: onBoardingPayload) {
    setIsLoading(true);

    try {
      const result = await user?.update({
        unsafeMetadata: {
          isOnboarded: true,
          name: data.name,
          phone_number: data.phone_number,
          gender: gender,
        },
      });

      // navigate to dashboard
      router.replace("/dashboard/(user)");
      return;
    } catch (err) {
      if (isClerkAPIResponseError(err)) {
        setError(err.errors[0]?.longMessage ?? err.errors[0]?.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
      console.log(JSON.stringify(err, null, 2));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <SafeAreaView className="bg-white flex-1">
      <View className="flex-1 items-center justify-center px-6">
        <View className="items-center">
          <View>
            <Text className="text-3xl font-semibold text-center">
              Complete Your Profile
            </Text>
            <Text className="text-brand-muted font-sans text-xs text-center mt-2">
              Don't worry, only you can see your personal{"\n"} data. No one
              else will be able to see it
            </Text>
          </View>

          <View className="mt-8">
            {/* This will be having a picker but sooner! */}
            <View className="relative rounded-full">
              <Image
                source={require("@/assets/placeholders/user-placeholder.png")}
                className="size-[120px] rounded-full"
                resizeMode="cover"
              />

              <View className="bg-brand-primary p-2 absolute rounded-full border border-white bottom-0 right-1">
                <Pencil size={10} color={"white"} />
              </View>
            </View>
          </View>
        </View>

        <View className="mt-8 w-full">
          <View className="w-full mb-2">
            <Text className="mb-1 font-semibold">Name</Text>
            <Controller
              control={control}
              name="name"
              rules={{
                required: "Name is required",
                minLength: {
                  value: 2,
                  message: "Name must be at least 2 characters",
                },
              }}
              render={({ field: { value, onChange } }) => (
                <Input
                  placeholder="John Doe"
                  value={value}
                  onChangeText={onChange}
                  className={`${errors.name ? "border border-red-500" : ""}`}
                  autoCapitalize="words"
                />
              )}
            />

            {errors.name && (
              <Text className="font-sans text-xs uppercase text-brand-error">
                {errors.name.message}
              </Text>
            )}
          </View>
          <View className="w-full mb-2">
            <Text className="mb-1 font-semibold">Phone Number</Text>
            <Controller
              control={control}
              name="phone_number"
              rules={{
                required: "Phone Number is required",
                maxLength: {
                  value: 11,
                  message: "Phone number cannot be exceed to 11 characters",
                },
                minLength: {
                  value: 11,
                  message: "Phone number must be consist of 11 digits",
                },
              }}
              render={({ field: { value, onChange } }) => (
                <Input
                  placeholder="09**********"
                  keyboardType="phone-pad"
                  value={value}
                  onChangeText={onChange}
                  className={`${errors.phone_number ? "border border-red-500" : ""}`}
                />
              )}
            />

            {errors.phone_number && (
              <Text className="font-sans text-xs uppercase text-brand-error">
                {errors.phone_number.message}
              </Text>
            )}
          </View>
          <View className="w-full mb-8">
            <Text className="mb-1 font-semibold">Gender</Text>
            <Select value={gender} onValueChange={setGender}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent className="w-[90%]">
                <SelectGroup>
                  <SelectLabel>Gender</SelectLabel>
                  {GENDER_OPTIONS.map((option) => (
                    <SelectItem
                      key={option.value}
                      label={option.label}
                      value={option.value}
                    >
                      <Text className="font-sans">{option.label}</Text>
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </View>
        </View>

        <TouchableOpacity
          className="bg-brand-primary p-4 rounded-full w-full"
          disabled={isLoading}
          activeOpacity={0.8}
          onPress={handleSubmit(onSubmit)}
        >
          {isLoading ? (
            <ActivityIndicator color={"#ffffff"} size={"small"} />
          ) : (
            <Text className="text-white font-sans text-base text-center">
              Complete Profile
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
