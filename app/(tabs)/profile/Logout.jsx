import { useEffect } from "react";
import { auth } from "../../../config/firebase";
import { useRouter } from "expo-router";
import { View, ActivityIndicator } from "react-native";

const Logout = () => {
  const router = useRouter();

  useEffect(() => {
    const handleLogout = async () => {
      try {
        await auth.signOut();
        router.replace("/Welcome");
      } catch (error) {
        console.error("Logout error:", error);
      }
    };

    handleLogout();
  }, []);

  return (
    <View className="flex-1 justify-center items-center bg-black">
      <ActivityIndicator size="large" color="#84cc16" />
    </View>
  );
};

export default Logout;
