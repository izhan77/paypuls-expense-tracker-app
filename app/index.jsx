import { View } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { useFonts } from "expo-font";

export default function Index() {
  const router = useRouter();
  const [fontsLoaded] = useFonts({
    MonaSansExtraBold: require("../assets/fonts/static/MonaSans-ExtraBold.ttf"),
  });

  useEffect(() => {
    if (!fontsLoaded) return;

    const timer = setTimeout(() => {
      router.replace("/(auth)/Welcome");
    }, 3200);

    return () => clearTimeout(timer);
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <LinearGradient
      colors={["#FFFFFF", "#FFFFFF"]}
      locations={[0, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{ flex: 1 }}
    >
      <View className="flex-1 justify-center items-center">
        <Image
          source={require("../assets/images/g1.gif")}
          style={{ width: 400, height: 400 }}
          contentFit="cover"
          transition={1000}
        />
      </View>
    </LinearGradient>
  );
}
