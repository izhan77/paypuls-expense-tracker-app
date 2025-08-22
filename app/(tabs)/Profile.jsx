import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { auth } from "../../config/firebase";
import React, { useState } from "react";
import Navbar from "../../assets/components/Navbar";
import { Image } from "expo-image";
import { useRouter, useFocusEffect } from "expo-router";
import {
  UserRoundPen,
  ChevronLeft,
  ChevronRight,
  Settings,
  Lock,
  LogOut,
} from "lucide-react-native";

const Profile = () => {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useFocusEffect(
    React.useCallback(() => {
      const currentUser = auth.currentUser;
      if (currentUser) {
        setUser({
          name: currentUser.displayName || "User",
          email: currentUser.email || "No email",
          photoURL: currentUser.photoURL || null,
        });
      }
    }, [])
  );

  return (
    <View className="flex-1">
      <LinearGradient
        colors={["#184204", "#1C2008", "#0B0C0B"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="flex-1 pt-14 px-4"
      >
        {/* Navigate Back Button */}
        <TouchableOpacity
          onPress={() => router.replace("/(tabs)/Home")}
          className="absolute left-5 top-14 p-3 rounded-2xl flex justify-center z-[999] items-center bg-lime-400"
        >
          <ChevronLeft stroke="#000000" size={23} strokeWidth={4} />
        </TouchableOpacity>
        <ScrollView className="flex-1">
          <View className="items-center mb-8">
            <Text className="font-monaextrabold text-white text-5xl mb-8">
              Profile
            </Text>

            {/* Profile Image */}
            <View className="relative flex-1">
              <View className="w-52 h-52 flex justify-center items-center rounded-full overflow-hidden mb-6 ">
                <Image
                  source={
                    user?.photoURL
                      ? { uri: user.photoURL }
                      : require("../../assets/images/avatar.png")
                  }
                  style={{ width: "100%", height: "100%" }}
                  contentFit="cover"
                  transition={200}
                  className="overflow-hidden"
                />
              </View>
            </View>

            {user ? (
              <>
                <Text className="text-white text-3xl font-monaextrabold mb-2">
                  {user.name}
                </Text>
                <Text className="text-gray-400 text-base">{user.email}</Text>
              </>
            ) : (
              <Text className="text-white">Loading user data...</Text>
            )}

            <View className="flex mt-5 gap-y-3 w-full">
              {/* Edit Profile */}
              <TouchableOpacity
                onPress={() => router.replace("/(tabs)/profile/EditProfile")}
                style={{
                  backgroundColor: "rgba(0, 0, 0, 0.2)",
                  borderRadius: 20,
                }}
                className="py-4 rounded-2xl px-3 flex items-center flex-row justify-between"
              >
                <View className="flex-row items-center gap-x-6">
                  <View className="bg-[#575AEB] p-3 rounded-xl">
                    <UserRoundPen size={25} stroke="#FFFFFF" />
                  </View>
                  <Text className="text-white text-xl font-monaextrabold">
                    Edit Profile
                  </Text>
                </View>
                <ChevronRight size={25} stroke="#FFFFFF" />
              </TouchableOpacity>

              {/* Settings */}
              <TouchableOpacity
                style={{
                  backgroundColor: "rgba(0, 0, 0, 0.2)",
                  borderRadius: 20,
                }}
                className="py-4 rounded-2xl px-3 flex items-center flex-row justify-between"
              >
                <View className="flex-row items-center gap-x-6">
                  <View className="bg-[#02885F] p-3 rounded-xl">
                    <Settings size={25} stroke="#FFFFFF" />
                  </View>
                  <Text className="text-white text-xl font-monaextrabold">
                    Settings
                  </Text>
                </View>
                <ChevronRight size={25} stroke="#FFFFFF" />
              </TouchableOpacity>

              {/* Privacy Policy */}
              <TouchableOpacity
                onPress={() => router.replace("/(tabs)/profile/PrivacyPolicy")}
                style={{
                  backgroundColor: "rgba(0, 0, 0, 0.2)",
                  borderRadius: 20,
                }}
                className="py-4 rounded-2xl px-3 flex items-center flex-row justify-between"
              >
                <View className="flex-row items-center gap-x-6">
                  <View className="bg-[#484848] p-3 rounded-xl">
                    <Lock size={25} stroke="#FFFFFF" />
                  </View>
                  <Text className="text-white text-xl font-monaextrabold">
                    Privacy Policy
                  </Text>
                </View>
                <ChevronRight size={25} stroke="#FFFFFF" />
              </TouchableOpacity>

              {/* Logout */}
              <TouchableOpacity
                onPress={() => router.replace("/(tabs)/profile/Logout")}
                style={{
                  backgroundColor: "rgba(0, 0, 0, 0.2)",
                  borderRadius: 20,
                }}
                className="py-4 rounded-2xl px-3 flex items-center flex-row justify-between"
              >
                <View className="flex-row items-center gap-x-6">
                  <View className="bg-[#CE183C] p-3 rounded-xl">
                    <LogOut size={25} stroke="#FFFFFF" />
                  </View>
                  <Text className="text-white text-xl font-monaextrabold">
                    Log Out
                  </Text>
                </View>
                <ChevronRight size={25} stroke="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* Bottom Navigation */}
        <View className="absolute bottom-5 left-4 right-4">
          <Navbar />
        </View>
      </LinearGradient>
    </View>
  );
};

export default Profile;
