import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  Image,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { createWallet } from "../../utils/walletService";
import { auth } from "../../config/firebase";
import { Upload } from "lucide-react-native";

const AddWalletModal = ({ visible, onClose, onWalletAdded }) => {
  const [walletName, setWalletName] = useState("");
  const [amount, setAmount] = useState("");
  const [image, setImage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  const handleAddWallet = async () => {
    if (!walletName.trim()) {
      setError("Please enter a wallet name");
      setSuccess("");
      return;
    }

    try {
      setUploading(true);
      setError("");
      setSuccess("");

      const iconUrl = image ? image.uri : "";
      const walletAmount = amount ? parseFloat(amount) : 0;

      // Validate amount
      if (amount && (isNaN(walletAmount) || walletAmount < 0)) {
        setError("Please enter a valid amount");
        setUploading(false);
        return;
      }

      const userId = auth.currentUser?.uid;
      if (!userId) {
        setError("Please log in first");
        setUploading(false);
        return;
      }

      const result = await createWallet(
        userId,
        walletName.trim(),
        iconUrl,
        walletAmount
      );

      if (result.success) {
        setSuccess("Wallet added successfully! 🎉");
        setError("");

        setTimeout(() => {
          onWalletAdded();
          setWalletName("");
          setAmount("");
          setImage(null);
          setSuccess("");
          onClose();
        }, 3000);
      } else {
        setError("Failed to add wallet: " + (result.error || "Unknown error"));
        setSuccess("");
      }
    } catch (err) {
      console.error("Error adding wallet:", err);
      setError(
        "Something went wrong. Please check your internet connection and try again."
      );
      setSuccess("");
    } finally {
      setUploading(false);
    }
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-center bg-black p-6">
        <View className="bg-gray-900 rounded-2xl p-6">
          {/* Header */}
          <View className="items-center mb-6">
            <Text className="text-white text-4xl font-monaextrabold">
              New Wallet
            </Text>
          </View>

          {/* Wallet Name Input */}
          <TextInput
            className="border border-white text-white p-4 rounded-xl mb-4"
            placeholder="Wallet Name"
            placeholderTextColor="#888"
            value={walletName}
            onChangeText={setWalletName}
          />

          {/* Amount Input */}
          <TextInput
            className="border border-white text-white p-4 rounded-xl mb-4"
            placeholder="Initial Amount (Optional)"
            placeholderTextColor="#888"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
          />

          {/* Image Preview or Upload Button */}
          {image ? (
            <TouchableOpacity onPress={pickImage} className="items-center mb-4">
              <Image
                source={{ uri: image.uri }}
                style={{ width: 150, height: 150, borderRadius: 12 }}
              />
              <Text className="text-gray-400 mt-2">Tap to change</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={pickImage}
              className="border-2 border-dashed border-gray-600 rounded-xl p-6 items-center mb-6"
            >
              <Upload stroke="#888" size={30} />
              <Text className="text-gray-400 mt-2">Upload Icon (Optional)</Text>
            </TouchableOpacity>
          )}

          {/* Action Buttons */}
          <View className="flex-row justify-between mt-4 gap-x-4">
            <TouchableOpacity
              onPress={onClose}
              className="bg-white rounded-2xl px-4 py-4 flex-1 mr-2 justify-center"
            >
              <Text className="text-black text-center font-bold">Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleAddWallet}
              disabled={!walletName.trim() || uploading}
              className={`${
                !walletName.trim() ? "bg-lime-700" : "bg-lime-500"
              } rounded-2xl px-4 py-3 flex-1 ml-2 justify-center`}
            >
              <Text className="text-black text-center font-bold">
                {uploading ? "Adding..." : "Add Wallet"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Success/Error Messages */}
          {error ? (
            <Text className="text-red-500 text-center font-monaextrabold mt-4">
              {error}
            </Text>
          ) : null}

          {success ? (
            <Text className="text-green-500 text-center font-monaextrabold mt-4">
              {success}
            </Text>
          ) : null}
        </View>
      </View>
    </Modal>
  );
};

export default AddWalletModal;
