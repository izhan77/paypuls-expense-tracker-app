import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState, useCallback } from "react";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { auth, db } from "../../../config/firebase";
import { updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useRouter, useFocusEffect } from "expo-router";
import { Pencil, ChevronLeft } from "lucide-react-native";
import ButtonLoading from "../../../assets/components/animations/ButtonLoading";

const EditProfile = () => {
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const router = useRouter();

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      setName(user.displayName || "");
      setPhoto(user.photoURL || null);
    }
  }, []);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  const handleUpdate = async () => {
    setError("");
    if (!name.trim()) {
      setError("Name cannot be empty.");
      return;
    }

    try {
      setLoading(true);
      const user = auth.currentUser;

      await updateProfile(user, {
        displayName: name,
        photoURL: photo,
      });

      await setDoc(
        doc(db, "users", user.uid),
        {
          name,
          photoURL: photo,
          email: user.email,
          updatedAt: new Date(),
        },
        { merge: true }
      );

      setSuccessMsg("Profile updated successfully!");

      setTimeout(() => {
        router.replace("/(tabs)/Profile");
      }, 3000);
    } catch (err) {
      setError("Something went wrong while updating :(");
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setSuccessMsg("");
      setError("");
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
        <ScrollView className="flex-1">
          {/* Navigate Back Button */}
          <TouchableOpacity
            onPress={() => router.replace("/(tabs)/Profile")}
            className="absolute left-3 top-1 p-3 rounded-2xl flex justify-center items-center bg-lime-400"
          >
            <ChevronLeft stroke="#000000" size={23} strokeWidth={4} />
          </TouchableOpacity>

          <Text className="text-white font-monaextrabold text-4xl mt-20 text-center mb-6">
            Update Profile
          </Text>

          {/* Avatar */}
          <View className="relative flex-1">
            <View className="items-center mb-8">
              <TouchableOpacity onPress={pickImage}>
                <View className="relative w-58 h-58 rounded-full overflow-hidden flex items-center justify-center">
                  <Image
                    source={
                      photo
                        ? { uri: photo }
                        : require("../../../assets/images/avatar.png")
                    }
                    style={{ width: 192, height: 192 }}
                  />
                </View>
              </TouchableOpacity>
            </View>

            {/* Pencil icon */}
            <TouchableOpacity
              onPress={pickImage}
              className="absolute right-[6rem] bottom-[3rem] bg-white rounded-full p-3 shadow-md z-[999]"
            >
              <Pencil size={20} color="#000" />
            </TouchableOpacity>
          </View>

          {/* Name input */}
          <Text className="text-white text-xl mb-3 font-monaextrabold">
            Name
          </Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Enter your name"
            placeholderTextColor="#999"
            className="text-white border border-gray-500 px-5 py-5 rounded-2xl font-monaextrabold mb-6"
          />

          {error ? (
            <Text className="text-red-500 text-center font-monaextrabold mb-3">
              {error}
            </Text>
          ) : null}

          {successMsg ? (
            <Text className="text-green-500 text-center font-monaextrabold mb-3">
              {successMsg}
            </Text>
          ) : null}

          <TouchableOpacity
            onPress={handleUpdate}
            disabled={loading}
            className="bg-lime-500 py-4 rounded-2xl items-center justify-center"
            style={{ height: 55 }} 
          >
            {loading ? (
              <ButtonLoading />
            ) : (
              <Text className="text-black text-2xl font-monaextrabold">
                Update
              </Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      </LinearGradient>
    </View>
  );
};

export default EditProfile;
