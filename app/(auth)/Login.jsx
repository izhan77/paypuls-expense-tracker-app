import { useState } from "react";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View, TextInput } from "react-native";
import { Mail, Lock, Eye, EyeClosed, ChevronLeft } from "lucide-react-native";
import { loginUser } from "../../utils/auth";
import Button from "../../assets/components/buttons/Button";

const Login = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Password Toggle Function
  const handlePasswordVisible = () => {
    setPasswordVisible(!passwordVisible);
  };

  // Login Redirect Dashboard Function
  const handleLogin = async () => {
    if (!email || !password) {
      setError("Both email and password are required.");
      return;
    }

    setLoading(true);
    const result = await loginUser(email, password);

    if (result.success) {
      setError("");
      const username = result.user.displayName || "User";
      router.replace({
        pathname: "/(tabs)/Redirect",
        params: { username },
      });
    } else {
      setLoading(false);
      setError(result.error);
    }
  };

  return (
    <View className="flex-1 bg-[#161616]">
      {/* Navigate Back Button */}
      <TouchableOpacity
        onPress={() => router.push("./Welcome")}
        className="absolute left-8 top-16 p-3 rounded-2xl flex justify-center items-center bg-lime-400"
      >
        <ChevronLeft stroke="#000000" size={23} strokeWidth={4} />
      </TouchableOpacity>

      <View className="p-7 flex-1 justify-center gap-y-10">
        {/* Heading */}
        <View className="gap-y-3">
          <Text className="font-monaextrabold text-5xl text-white">Hey,</Text>
          <Text className="font-monaextrabold text-5xl text-white">
            Welcome Back
          </Text>
        </View>

        <View className="gap-y-6">
          <Text className="font-monaextrabold text-white">
            Login now to track all your expenses
          </Text>

          {/* Login Form */}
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
            <Text className="absolute right-1 text-white bottom-[-33]">
              Forgot Password ?
            </Text>
          </View>

          {/* Login Button */}
          <View className="flex items-center mt-8">
            <Button onPress={handleLogin} loading={loading}>
              Login
            </Button>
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
                Not on Paypuls yet?{" "}
              </Text>
              <TouchableOpacity onPress={() => router.navigate("./SignUp")}>
                <Text className="text-lime-300 font-monaextrabold">
                  Sign up
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Login;
