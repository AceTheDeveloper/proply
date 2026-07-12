import { isClerkAPIResponseError, useSignIn } from "@clerk/clerk-expo";
import { Link, router } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type SignInPayload = {
  email: string;
  password: string;
};

export default function Signin() {
  const { isLoaded, setActive, signIn } = useSignIn();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<SignInPayload>();

  async function onSubmit(data: SignInPayload) {
    setIsLoading(true);
    setError(null);
    try {
      const result = await signIn?.create({
        identifier: data.email,
        password: data.password,
      });

      if (result?.status === "complete") {
        await setActive!({ session: result.createdSessionId });
        router.replace("/");
      }
    } catch (err) {
      if (isClerkAPIResponseError(err)) {
        setError(err.errors[0]?.longMessage ?? "Invalid email or password.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  }

  if (!isLoaded) {
    return null;
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 bg-white items-center justify-center px-6">
        {/* Header */}
        <View className="w-full mb-6">
          <Text className="text-3xl text-center font-semibold">Sign In</Text>
          <Text className="text-brand-muted mt-2 text-sm text-center font-sans">
            Hi! Welcome back, you've been missed
          </Text>
        </View>

        {/* Form */}
        <View className="w-full">
          <View className="mb-4">
            <Text className="mb-2 font-sans font-medium">Email</Text>
            <Controller
              control={control}
              name="email"
              rules={{ required: "Email is Required" }}
              render={({ field: { value, onChange } }) => (
                <TextInput
                  value={value}
                  onChangeText={onChange}
                  placeholder="example@gmail.com"
                  className={`placeholder:text-brand-muted bg-input px-5 py-4 rounded-xl font-sans ${errors.email || error ? "border border-brand-error" : ""}`}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              )}
            />

            {errors.email && (
              <Text className="font-sans uppercase text-brand-error">
                {errors.email?.message}
              </Text>
            )}
          </View>

          <View>
            <Text className="mb-2 font-sans font-medium">Password</Text>
            <Controller
              control={control}
              name="password"
              rules={{ required: "Password is required" }}
              render={({ field: { value, onChange } }) => (
                <TextInput
                  value={value}
                  onChangeText={onChange}
                  placeholder="••••••••••••••"
                  className={`placeholder:text-brand-muted bg-input text-black px-5 py-4 rounded-xl font-sans ${errors.password || error ? "border border-brand-error" : ""}`}
                  secureTextEntry
                />
              )}
            />

            {errors.password && (
              <Text className="font-sans uppercase text-brand-error">
                {errors.password?.message}
              </Text>
            )}

            {error && (
              <Text className="font-sans uppercase text-brand-error">
                {error}
              </Text>
            )}
          </View>

          <View className="mt-3">
            <Link href="/" asChild>
              <TouchableOpacity>
                <Text className="font-semibold text-brand-primary text-right font-sans text-sm">
                  Forgot Password?
                </Text>
              </TouchableOpacity>
            </Link>
          </View>

          <TouchableOpacity
            className="bg-brand-primary p-4 rounded-full mt-8 active:opacity-80"
            disabled={isLoading}
            onPress={handleSubmit(onSubmit)}
          >
            {isLoading ? (
              <ActivityIndicator size={"large"} />
            ) : (
              <Text className="text-white text-base font-semibold font-sans text-center">
                Sign In
              </Text>
            )}
          </TouchableOpacity>

          {/* Separator */}
          <View className="flex-row items-center mt-8">
            <View className="flex-1 h-px bg-brand-light" />
            <Text className="text-xs font-sans text-brand-muted mx-3">OR</Text>
            <View className="flex-1 h-px bg-brand-light" />
          </View>

          {/* Google Sign-in */}
          <TouchableOpacity className="border border-brand-light p-3 rounded-full mt-6 active:opacity-70">
            <View className="flex-row items-center justify-center gap-2">
              <Image
                source={require("@/assets/icons/google-icon.png")}
                className="size-6"
              />
              <Text className="font-sans font-medium">
                Continue with Google
              </Text>
            </View>
          </TouchableOpacity>

          {/* Sign up link */}
          <View className="mt-8 mb-4">
            <Text className="font-sans text-center text-brand-muted">
              Don't have an account?{" "}
              <Link href="/(auth)/Signup" asChild>
                <Text className="underline text-brand-primary font-medium">
                  Sign Up
                </Text>
              </Link>
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
