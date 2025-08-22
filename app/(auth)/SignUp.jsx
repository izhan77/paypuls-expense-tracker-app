import { useState } from "react";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View, TextInput } from "react-native";
import {
  Mail,
  Lock,
  Eye,
  EyeClosed,
  ChevronLeft,
  User,
} from "lucide-react-native";
import { registerUser } from "../../utils/auth";

const SignUp = () => {
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [error, setError] = useState("");

  const handlePasswordVisible = () => {
    setPasswordVisible(!passwordVisible);
  };

  return (
    <View className="bg-[#161616] flex-1">
      {/* Navigate Back Button */}
      <TouchableOpacity
        onPress={() => router.push("./Welcome")}
        className="absolute left-8 top-16 p-3 rounded-2xl flex justify-center items-center bg-lime-400"
      >
        <ChevronLeft stroke="#000000" size={23} strokeWidth={4} />
      </TouchableOpacity>

      <View className="p-7 flex-1 justify-center gap-y-10">
        <View className="gap-y-3">
          <Text className="font-monaextrabold text-5xl text-white">Let's</Text>
          <Text className="font-monaextrabold text-5xl text-white">
            Get Started
          </Text>
        </View>

        <View className="gap-y-5">
          <Text className="font-monaextrabold text-white">
            Create an account to track your expenses
          </Text>

          {/* SignUp Form */}
          {/* UserName */}
          <View className="flex flex-row items-center border border-white rounded-2xl px-3 py-1">
            <User stroke="#FFFFFF" />
            <TextInput
              placeholder="Enter your name"
              placeholderTextColor="#FFFFFF"
              className="px-3 flex-1 text-white"
              value={userName}
              onChangeText={setUserName}
            />
          </View>
          {/* Email Input */}
          <View className="flex flex-row items-center border border-white rounded-2xl px-3 py-1">
            <Mail stroke="#FFFFFF" />
            <TextInput
              placeholder="Enter your email"
              placeholderTextColor="#FFFFFF"
              keyboardType="email-address"
              autoCapitalize="none"
              className="px-3 flex-1 text-white"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {/* Password Input */}
          <View className="relative">
            <View className="flex flex-row items-center border border-white rounded-2xl px-3 py-1">
              <Lock stroke="#FFFFFF" />
              <TextInput
                placeholder="Enter your password"
                placeholderTextColor="#FFFFFF"
                className="px-3 flex-1 text-white"
                // secureTextEntry={!passwordVisible}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity
                onPress={handlePasswordVisible}
                style={{ marginLeft: "auto" }}
              >
                {passwordVisible ? (
                  <Eye stroke="#FFFFFF" />
                ) : (
                  <EyeClosed stroke="#FFFFFF" />
                )}
              </TouchableOpacity>
            </View>
          </View>

          <View className="flex items-center">
            <TouchableOpacity
              onPress={async () => {
                if (!userName || !email || !password) {
                  setError("All fields are required.");
                  return;
                }

                const result = await registerUser(email, password, userName);

                if (result.success) {
                  setError("");
                  router.navigate("/Login");
                } else {
                  setError(result.error);
                }
              }}
              className="bg-lime-400 py-4 rounded-2xl items-center justify-center min-w-[330px] mt-4"
            >
              <Text className="text-black font-monaextrabold text-2xl">
                Sign up
              </Text>
            </TouchableOpacity>

            {error ? (
              <Text className="text-red-500 text-center font-monaextrabold mt-4">
                {error}
              </Text>
            ) : null}
          </View>
          <View className="gap-y-7">
            <Text className="text-center text-gray-300 font-monaextrabold">
              By continuing, you agree to Paypul's{" "}
              <Text className="text-white font-monaextrabold">
                Terms of Service, Privacy Policy
              </Text>
            </Text>
            <View className="flex-row justify-center">
              <Text className="text-center font-monaextrabold text-gray-300">
                Already a member?{" "}
              </Text>
              <TouchableOpacity onPress={() => router.push("./Login")}>
                <Text className="text-lime-300 font-monaextrabold">Log in</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default SignUp;
