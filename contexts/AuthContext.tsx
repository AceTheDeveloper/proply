import { useAuth, useUser } from "@clerk/clerk-expo";
import { usePathname, useRouter, useSegments } from "expo-router";
import React, { createContext, useContext, useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

type AuthContextType = {
  isSignedIn: boolean;
  isLoaded: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const path = usePathname();

  console.log(path);

  const { isSignedIn, isLoaded } = useAuth();
  const { user } = useUser();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    if (!isLoaded) return;

    // console.log(segments);
    const inAuthGroup = segments[0] === "(auth)";
    const inOnboarding = segments[0] === "onboarding";

    if (isSignedIn && !user?.unsafeMetadata.isOnboarded && !inOnboarding) {
      router.replace("/onboarding");
      return;
    }

    if (!isSignedIn && !inAuthGroup) {
      router.replace("/(auth)/Signin");
      return;
    }
    if (isSignedIn && user?.unsafeMetadata?.isOnboarded && inAuthGroup) {
      router.replace("/dashboard/(user)");
      return;
    } else {
      console.log("Why am I here?");
      return;
    }

    console.log("Hello");
  }, [isLoaded, isSignedIn, segments, user?.unsafeMetadata?.isOnboarded]);

  if (!isLoaded) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator className="text-brand-primary" size="large" />
      </View>
    );
  }

  return (
    <AuthContext.Provider value={{ isSignedIn: !!isSignedIn, isLoaded }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAppAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAppAuth must be used within AuthProvider");
  return ctx;
}
