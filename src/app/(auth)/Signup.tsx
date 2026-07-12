import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { isClerkAPIResponseError, useSignUp } from "@clerk/clerk-expo";
import { Link, router } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SCREEN_HEIGHT = Dimensions.get("window").height;

type SignUpPayload = {
  name: string;
  email: string;
  password: string;
};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View className="mb-4">
      <Text className="font-sans font-semibold text-base mb-1">{title}</Text>
      <Text className="font-sans text-sm text-brand-muted leading-5">
        {children}
      </Text>
    </View>
  );
}

function TermsAndCondition() {
  return (
    <>
      <Text className="font-sans text-xs text-brand-muted mb-4">
        Last updated: July 2026
      </Text>

      <Text className="font-sans text-sm mb-4 leading-5">
        Welcome to Proply. By creating an account or using the app, you agree to
        the following terms.
      </Text>

      <Section title="1. Acceptance of Terms">
        By accessing or using Proply, you agree to be bound by these Terms and
        Conditions. If you do not agree, please discontinue use of the app.
      </Section>

      <Section title="2. Account Registration">
        {
          "To use certain features of Proply, you must create an account. You agree to:\n"
        }
        {"• Provide accurate and complete information during registration\n"}
        {"• Keep your login credentials secure and confidential\n"}
        {"• Notify us immediately of any unauthorized access to your account\n"}
        {"• Be responsible for all activity that occurs under your account"}
      </Section>

      <Section title="3. Property Listings">
        {
          "Proply provides access to property listings for browsing and informational purposes only.\n"
        }
        {
          '• Listings are provided "as is" and may be sourced from third parties\n'
        }
        {
          "• Proply does not guarantee the accuracy, availability, or pricing of any listing\n"
        }
        {
          "• Proply is not a party to any transaction between users and property owners, agents, or brokers\n"
        }
        {
          "• Users are responsible for independently verifying listing details before making any decisions"
        }
      </Section>

      <Section title="4. Saved Favorites">
        Proply allows you to save properties to your favorites for easy access.
        Saved favorites are tied to your account and may be lost if your account
        is deleted or deactivated.
      </Section>

      <Section title="5. User Conduct">
        {"You agree not to:\n"}
        {"• Use the app for any unlawful purpose\n"}
        {"• Attempt to access other users' accounts or data\n"}
        {"• Interfere with or disrupt the app's functionality\n"}
        {"• Upload false, misleading, or inappropriate content"}
      </Section>

      <Section title="6. Intellectual Property">
        All content, branding, and design within Proply — excluding third-party
        listing data — are the property of Proply and may not be copied,
        modified, or distributed without permission.
      </Section>

      <Section title="7. Limitation of Liability">
        {
          'Proply is provided on an "as is" and "as available" basis. We make no warranties regarding the accuracy of listings or the availability of the service, and we are not liable for any damages arising from your use of the app.'
        }
      </Section>

      <Section title="8. Changes to These Terms">
        We may update these Terms and Conditions from time to time. Continued
        use of the app after changes are posted constitutes acceptance of the
        revised terms.
      </Section>

      <Section title="9. Contact">
        If you have any questions about these Terms, please reach out through
        the app's support channel.
      </Section>

      <Text className="font-sans text-xs italic text-brand-muted mt-2 mb-2">
        This is a placeholder Terms and Conditions for demonstration purposes as
        part of a portfolio project.
      </Text>
    </>
  );
}

export default function SignUp() {
  const [accepted, setAccepted] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<SignUpPayload>();

  const { isLoaded, signUp } = useSignUp();

  async function onSubmit(data: SignUpPayload) {
    if (!accepted) {
      setError("You must accept the Terms and Conditions");
      return;
    }

    setError(null);

    try {
      await signUp!.create({
        emailAddress: data.email,
        password: data.password,
      });

      await signUp!.prepareEmailAddressVerification({ strategy: "email_code" });

      // Navigate to verification screens
      router.push({
        pathname: "/(auth)/Verification",
        params: { email: data.email, name: data.name },
      });
    } catch (err) {
      if (isClerkAPIResponseError(err)) {
        setError(err.errors[0]?.longMessage ?? err.errors[0]?.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
      console.log(JSON.stringify(err, null, 2)); // handy for debugging shape
    }
  }

  if (!isLoaded) {
    return (
      <View>
        <ActivityIndicator size="large" className="text-brand-primary" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 bg-white items-center justify-center px-6">
        {/* Header */}
        <View className="w-full mb-6">
          <Text className="text-3xl text-center font-sans font-semibold">
            Create Account
          </Text>
          <Text className="text-brand-muted mt-2 text-sm text-center font-sans">
            Fill you information below or register {"\n"} with your social
            account
          </Text>
        </View>

        {/* Form */}
        <View className="w-full">
          <View className="mb-4">
            <Text className="mb-2 font-sans font-medium">Name</Text>
            <Controller
              name="name"
              control={control}
              rules={{
                required: "Name is required",
                minLength: {
                  value: 2,
                  message: "Name must be at least 2 characters",
                }, // was `min`, wrong key for strings
              }}
              render={({ field: { value, onChange } }) => (
                <TextInput
                  placeholder="John Doe"
                  value={value}
                  onChangeText={onChange}
                  className={`placeholder:text-brand-muted bg-input px-5 py-4 rounded-xl font-sans ${errors.name ? "border border-red-500" : ""}`}
                  autoCapitalize="words"
                />
              )}
            />

            {errors.name && (
              <Text className="font-sans text-brand-error text-xs uppercase mt-2">
                {errors.name.message}
              </Text>
            )}
          </View>

          <View className="mb-4">
            <Text className="mb-2 font-sans font-medium">Email</Text>
            <Controller
              name="email"
              control={control}
              rules={{ required: "Email is required" }}
              render={({ field: { value, onChange } }) => (
                <TextInput
                  placeholder="example@gmail.com"
                  value={value}
                  onChangeText={onChange}
                  className={`placeholder:text-brand-muted bg-input px-5 py-4 rounded-xl font-sans  ${errors.email ? "border border-red-500" : ""}`}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              )}
            />

            {errors.email && (
              <Text className="font-sans text-brand-error text-xs uppercase mt-2">
                {errors.email.message}
              </Text>
            )}
          </View>

          <View>
            <Text className="mb-2 font-sans font-medium">Password</Text>
            <Controller
              name="password"
              control={control}
              rules={{
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
              }}
              render={({ field: { value, onChange } }) => (
                <TextInput
                  placeholder="••••••••••••••"
                  value={value}
                  onChangeText={onChange}
                  className={`placeholder:text-brand-muted bg-input px-5 py-4 rounded-xl font-sans text-black ${errors.password ? "border border-red-500" : ""}`}
                  secureTextEntry
                />
              )}
            />

            {errors.password && (
              <Text className="font-sans text-brand-error text-xs uppercase mt-2">
                {errors.password.message}
              </Text>
            )}
          </View>

          <View className="mt-3">
            <View className="flex-row items-center gap-2">
              <Checkbox
                checked={accepted}
                onCheckedChange={(val) => {
                  setAccepted(val);
                  if (val) setError(null); // clear the error once they check it
                }}
                className="border border-brand-muted"
              />
              <View className="flex-row">
                <Text className="font-sans text-sm">Agree with </Text>
                <Dialog>
                  <DialogTrigger>
                    <Text className="font-sans text-sm underline text-brand-primary">
                      Terms & Conditions
                    </Text>
                  </DialogTrigger>
                  <DialogContent
                    className="p-0"
                    style={{ maxHeight: SCREEN_HEIGHT * 0.8 }}
                  >
                    <View className="p-6">
                      <DialogHeader>
                        <DialogTitle>Terms and Conditions</DialogTitle>
                      </DialogHeader>
                    </View>
                    <ScrollView contentContainerClassName="p-2">
                      <TermsAndCondition />
                    </ScrollView>
                  </DialogContent>
                </Dialog>
              </View>
            </View>

            {error && (
              <Text className="font-sans text-brand-error text-xs uppercase mt-2">
                {error}
              </Text>
            )}
          </View>

          <TouchableOpacity
            className="bg-brand-primary p-4 rounded-full mt-8 active:opacity-80"
            onPress={handleSubmit(onSubmit)}
          >
            <Text className="text-white text-base font-semibold font-sans text-center">
              Sign Up
            </Text>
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

          {/* Sign in link */}
          <View className="mt-8 mb-4">
            <Text className="font-sans text-center text-brand-muted">
              Already have an account?{" "}
              <Link href="/(auth)/Signin" asChild>
                <Text className="underline text-brand-primary font-medium">
                  Sign In
                </Text>
              </Link>
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
