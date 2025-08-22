import { useEffect } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import LottieView from "lottie-react-native";

const Redirect = () => {
  const router = useRouter();
  const { username } = useLocalSearchParams();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/(tabs)/Home");
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 bg-[#161616] justify-center items-center">
      <LottieView
        style={{
          width: 500,
          height: 500,
        }}
        source={require("../../assets/components/animations/loading.json")}
        autoPlay
        loop
      />
    </View>
  );
};

export default Redirect;
