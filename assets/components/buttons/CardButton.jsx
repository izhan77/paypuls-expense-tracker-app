import { Pressable, Text } from "react-native";

const CardButton = ({title}) => {
  return (
    <Pressable className="bg-black px-5 py-2 rounded-full">
      <Text className="text-white font-monaextrabold text-sm">
        {title}
      </Text>
    </Pressable>
  );
};

export default CardButton;
