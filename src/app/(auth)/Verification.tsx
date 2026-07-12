import { Input } from "@/components/ui/input";
import { isClerkAPIResponseError, useSignUp, useUser } from "@clerk/clerk-expo";
import { router, useLocalSearchParams } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import {
  NativeSyntheticEvent,
  Pressable,
  Text,
  TextInput,
  TextInputKeyPressEventData,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const CODE_LENGTH = 6;

export default function Verification() {
  const { isLoaded, setActive, signUp } = useSignUp();
  const { user } = useUser();
  const [loading, isLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { email, name } = useLocalSearchParams<{
    email: string;
    name: string;
  }>();
  const [digits, setDigits] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (!email) {
      router.back();
      return;
    }
    const timer = setTimeout(() => inputRefs.current[0]?.focus(), 100);
    return () => clearTimeout(timer);
  }, [email]);

  function handleChange(text: string, index: number) {
    const value = text.replace(/[^0-9]/g, "").slice(-1);

    const next = [...digits];
    next[index] = value;
    setDigits(next);

    if (value && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when the last box is filled
    // if (next.every((d) => d !== "") && index === CODE_LENGTH - 1) {
    //   handleVerify(next.join(""));
    // }
  }

  function handleKeyPress(
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number,
  ) {
    if (e.nativeEvent.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
      const next = [...digits];
      next[index - 1] = "";
      setDigits(next);
    }
  }

  async function handleVerify(code: string) {
    isLoading(true);
    try {
      console.log("Verifying code:", code);
      const result = await signUp!.attemptEmailAddressVerification({ code });
      if (result.status === "complete") {
        await setActive!({ session: result.createdSessionId });

        await user?.update({
          unsafeMetadata: {
            isOnboarded: false,
            name: name,
          },
        });
      }
    } catch (err) {
      if (isClerkAPIResponseError(err)) {
        setError(err.errors[0]?.longMessage ?? err.errors[0]?.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
      console.log(JSON.stringify(err, null, 2));
    } finally {
      isLoading(false);
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 bg-white p-4">
        <View className="flex flex-row">
          <Pressable
            className="p-2 rounded-full border-2 border-brand-light"
            onPress={() => router.back()}
          >
            <ArrowLeft className="size-6 text-brand-muted" />
          </Pressable>
        </View>

        <View className="mt-10">
          <View>
            <Text className="text-center text-4xl font-semibold text-brand-secondary">
              Verify Code
            </Text>
            <Text className="text-center font-sans text-brand-muted mt-2">
              Please enter the code we just sent to email
            </Text>
            <Text className="text-center font-sans text-brand-primary">
              {email}
            </Text>
          </View>

          <View className="mt-5">
            <View>
              <View className="flex flex-row justify-between items-center gap-2">
                {digits.map((digit, index) => (
                  <Input
                    key={index}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    value={digit}
                    onChangeText={(text) => handleChange(text, index)}
                    onKeyPress={(e) => handleKeyPress(e, index)}
                    keyboardType="number-pad"
                    maxLength={1}
                    textAlign="center"
                    className={`flex-1 w-[50px] h-[50px] text-center text-lg font-semibold ${error ? "border border-brand-error" : ""}`}
                  />
                ))}
              </View>
              {error && (
                <Text className="font-sans text-brand-error text-xs mt-2">
                  {error}
                </Text>
              )}
            </View>

            <View className="mt-4">
              <Text className="text-center font-semibold text-brand-muted">
                Didn't receive OTP?
              </Text>
              <Pressable>
                <Text className="text-brand-secondary underline font-semibold text-center">
                  Resend code
                </Text>
              </Pressable>
            </View>

            <View className="mt-6">
              <TouchableOpacity
                className="p-4 bg-brand-primary rounded-full"
                onPress={() => handleVerify(digits.join(""))}
              >
                <Text className="text-white text-center text-base font-sans">
                  Verify
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
