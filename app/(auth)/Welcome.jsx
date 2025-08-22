import { Text, TouchableOpacity, View, ImageBackground } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { Image } from "expo-image";
import { useRouter } from "expo-router";

const Welcome = () => {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("../../assets/images/bg-blur-green.png")}
      resizeMode="cover"
      style={{ flex: 1 }}
      imageStyle={{ opacity: 1 }}
    >
      <TouchableOpacity
        onPress={() => router.push("./Login")}
        className="bg-black/80 z-10 px-5 py-2 rounded-full absolute right-7 top-12"
      >
        <Text className="text-white font-monaextrabold text-lg">Sign In</Text>
      </TouchableOpacity>

      <Animated.View
        className="flex-1 z-2 justify-center items-center"
        entering={FadeIn.duration(1500)}
      >
        <Image
          source={require("../../assets/images/g2.png")}
          style={{ width: 400, height: 400 }}
          contentFit="contain"
        />
      </Animated.View>

      <View className="w-full h-[45%] bg-black justify-center items-center gap-y-4">
        <Text className="text-white text-5xl text-center font-monaextrabold">
          SMALL SAVINGS TODAY, BIG <Text className='text-lime-400'>FREEDOM TOMORROW</Text>
        </Text>
        <Text className="text-gray-200 text-lg font-monaextrabold px-7 text-center">
          Budget like the future depends on it because it does!
        </Text>
        <TouchableOpacity
          onPress={() => router.push("./SignUp")}
          className="bg-lime-400 px-20 py-4 rounded-full mb-5"
        >
          <Text className="text-black font-monaextrabold text-2xl">
            Get Started
          </Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

export default Welcome;
