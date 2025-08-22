import { View, Animated, Easing } from "react-native";
import { useEffect, useRef } from "react";

const Dot = ({ delay, color }) => {
  const scale = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(scale, {
          toValue: 1,
          duration: 400,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 0.3,
          duration: 400,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();
    return () => animation.stop(); // cleanup
  }, [delay]);

  return (
    <Animated.View
      style={{
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: color,
        transform: [{ scale }],
        marginHorizontal: 4,
      }}
    />
  );
};

const ButtonLoading = ({ isHovered }) => {
  const dotColor = isHovered ? "#FFFFFF" : "#000000";

  return (
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center" }}>
      <Dot delay={0} color={dotColor} />
      <Dot delay={200} color={dotColor} />
      <Dot delay={400} color={dotColor} />
    </View>
  );
};

export default ButtonLoading;
