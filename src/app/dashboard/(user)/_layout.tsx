import { Tabs } from "expo-router";

export default function UserDashboardLayout() {
  console.log("Hellloooo");
  // const { location, error, getCurrentLocation } = useCurrentLocation();

  // useEffect(() => {
  //   getCurrentLocation();
  // }, []);

  // useEffect(() => {
  //   if (location) {
  //     console.log("User location:", location);
  //   }
  //   if (error) {
  //     console.log("Location error:", error);
  //   }
  // }, [location, error]);

  return <Tabs screenOptions={{ headerShown: false }}></Tabs>;
}
