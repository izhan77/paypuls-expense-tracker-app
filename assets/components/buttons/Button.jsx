import { TouchableOpacity, Text } from "react-native";
import ButtonLoading from "../animations/ButtonLoading"; 

const Button = ({ onPress, loading, children }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-lime-400 py-4 rounded-2xl items-center justify-center min-w-[330px] mt-12"
      style={{ height: 55 }} 
      disabled={loading}
    >
      {loading ? (
        <ButtonLoading isHovered={false} />
      ) : (
        <Text className="text-black font-monaextrabold text-2xl">
          {children}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default Button;
