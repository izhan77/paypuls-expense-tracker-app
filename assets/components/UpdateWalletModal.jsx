import { useState, useEffect } from "react";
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
import { updateWallet, deleteWallet } from "../../utils/walletService";
import { Upload, Trash2 } from "lucide-react-native";

const UpdateWalletModal = ({ visible, onClose, onWalletUpdated, wallet }) => {
  const [walletName, setWalletName] = useState("");
  const [amount, setAmount] = useState("");
  const [image, setImage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Initialize form with wallet data when modal opens
  useEffect(() => {
    if (wallet && visible) {
      setWalletName(wallet.name || "");
      setAmount(wallet.amount ? wallet.amount.toString() : "");
      setImage(wallet.iconUrl ? { uri: wallet.iconUrl } : null);
      setError("");
      setSuccess("");
    }
  }, [wallet, visible]);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  const handleUpdateWallet = async () => {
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

      const result = await updateWallet(wallet.id, {
        name: walletName.trim(),
        iconUrl: iconUrl,
        amount: walletAmount,
      });

      if (result.success) {
        setSuccess("Wallet updated successfully! 🎉");
        setError("");
        
        // Auto close after 3 seconds
        setTimeout(() => {
          onWalletUpdated();
          setSuccess("");
          onClose();
        }, 3000);
      } else {
        setError("Failed to update wallet: " + (result.error || "Unknown error"));
        setSuccess("");
      }
    } catch (err) {
      console.error("Error updating wallet:", err);
      setError("Something went wrong. Please try again.");
      setSuccess("");
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteWallet = () => {
    Alert.alert(
      "Delete Wallet",
      `Are you sure you want to delete "${walletName}"? This action cannot be undone.`,
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              setUploading(true);
              setError("");
              setSuccess("");
              
              const result = await deleteWallet(wallet.id);
              
              if (result.success) {
                setSuccess("Wallet deleted successfully! 🗑️");
                setError("");
                
                // Auto close after 3 seconds
                setTimeout(() => {
                  onWalletUpdated();
                  setSuccess("");
                  onClose();
                }, 3000);
              } else {
                setError("Failed to delete wallet: " + (result.error || "Unknown error"));
                setSuccess("");
              }
            } catch (err) {
              console.error("Error deleting wallet:", err);
              setError("Something went wrong. Please try again.");
              setSuccess("");
            } finally {
              setUploading(false);
            }
          }
        }
      ]
    );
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
          {/* Header with Delete Button */}
          <View className="flex-row justify-between items-center mb-6">
            <Text className="text-white text-4xl font-monaextrabold">Update Wallet</Text>
            <TouchableOpacity
              onPress={handleDeleteWallet}
              className="bg-red-500 rounded-full p-3"
              disabled={uploading}
            >
              <Trash2 stroke="#FFFFFF" size={20} />
            </TouchableOpacity>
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
            placeholder="Amount"
            placeholderTextColor="#888"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
          />

          {/* Image Preview or Upload Button */}
          {image ? (
            <TouchableOpacity
              onPress={pickImage}
              className="items-center mb-4"
            >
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
              <Text className="text-gray-400 mt-2">Upload Icon</Text>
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
              onPress={handleUpdateWallet}
              disabled={!walletName.trim() || uploading}
              className={`${
                !walletName.trim() ? "bg-lime-700" : "bg-lime-500"
              } rounded-2xl px-4 py-3 flex-1 ml-2 justify-center`}
            >
              <Text className="text-black text-center font-bold">
                {uploading ? "Updating..." : "Update Wallet"}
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

export default UpdateWalletModal;