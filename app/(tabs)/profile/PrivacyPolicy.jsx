import { Text, View, TouchableOpacity, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { ChevronLeft } from "lucide-react-native";
import { router } from "expo-router";

const PrivacyPolicy = () => {
  return (
    <View className="flex-1">
      <LinearGradient
        colors={["#184204", "#1C2008", "#0B0C0B"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="flex-1 pt-14 px-4"
      >
        {/* Back Button */}
        <TouchableOpacity
          onPress={() => router.replace("/(tabs)/Profile")}
          className="absolute left-6 top-12 p-3 rounded-2xl flex justify-center items-center bg-lime-400"
        >
          <ChevronLeft stroke="#000" size={23} strokeWidth={4} />
        </TouchableOpacity>

        {/* Heading */}
        <Text className="text-white font-monaextrabold text-5xl mt-20 text-center mb-6">
          Privacy Policy
        </Text>

        {/* Scrollable Content */}
        <ScrollView className="gap-y-9">
          <Text className="text-white text-lg text-center leading-6 font-monaextrabold">
            We respect your privacy and are committed to protecting your personal information. Here’s everything you need to know about how we handle your data.
          </Text>

          <Text className="text-lime-400 mt-8 font-monaextrabold text-lg">
            1. What We Collect
          </Text>
          <Text className="text-white text-base mt-1 font-monasemibold">
            We only collect the essentials — your name, email, and profile photo. Anything beyond that is entirely up to you.
          </Text>

          <Text className="text-lime-400 mt-8 font-monaextrabold text-lg">
            2. How Your Data Is Used
          </Text>
          <Text className="text-white mt-1 text-base font-monasemibold">
            Your data helps power key features of this app — like syncing your profile and tracking expenses. We don’t use it for anything outside the app experience.
          </Text>

          <Text className="text-lime-400 mt-8 font-monaextrabold text-lg">
            3. Cookies & Analytics
          </Text>
          <Text className="text-white mt-1 text-base font-monasemibold">
            We use cookies and analytics tools to monitor app performance and enhance your experience. No personal browsing or external tracking is involved.
          </Text>

          <Text className="text-lime-400 mt-8 font-monaextrabold text-lg">
            4. Third-Party Services
          </Text>
          <Text className="text-white mt-1 text-base font-monasemibold">
            We rely on trusted services like Firebase to store and manage your data. We never sell or share your personal info with anyone else.
          </Text>

          <Text className="text-lime-400 mt-8 font-monaextrabold text-lg">
            5. Policy Updates
          </Text>
          <Text className="text-white mt-1 text-base font-monasemibold">
            Whenever we update this policy, we’ll notify you in-app. Changes will always be transparent and easy to review.
          </Text>

          <Text className="text-lime-400 mt-8 font-monaextrabold text-lg">
            6. Security Practices
          </Text>
          <Text className="text-white mt-1 text-base font-monasemibold">
            Your data is encrypted both in transit and at rest. We follow best practices to ensure your information stays safe.
          </Text>

          <Text className="text-lime-400 text-center font-monaextrabold text-lg mt-7">
            Final Note:
          </Text>
          <Text className="text-white mt-1 text-center font-monasemibold">
            By using this app, you agree to this policy. If you have any questions, feel free to reach out.
          </Text>

          <Text className="text-white font-monaextrabold text-lg text-center mt-8 mb-12">
            Thank you for trusting us with your information :)
          </Text>
        </ScrollView>
      </LinearGradient>
    </View>
  );
};

export default PrivacyPolicy;
