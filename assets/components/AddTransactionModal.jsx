import { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  ScrollView,
} from "react-native";
import { ArrowDown, ArrowUp } from "lucide-react-native";
import { createTransaction } from "../../utils/transactionService";
import { fetchUserWallets } from "../../utils/walletService";
import { auth } from "../../config/firebase";
import { CATEGORIES } from "../../constants/categories";

const AddTransactionModal = ({ visible, onClose, onTransactionAdded }) => {
  const [transactionType, setTransactionType] = useState("expense");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedWallet, setSelectedWallet] = useState(null);
  const [wallets, setWallets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [cancelPressed, setCancelPressed] = useState(false);
  const [addPressed, setAddPressed] = useState(false);

  useEffect(() => {
    if (visible) {
      loadWallets();
      setAmount("");
      setDescription("");
      setSelectedCategory(null);
      setSelectedWallet(null);
      setError("");
      setSuccess("");
    }
  }, [visible]);

  const loadWallets = async () => {
    try {
      const uid = auth.currentUser.uid;
      const data = await fetchUserWallets(uid);
      setWallets(data);
      if (data.length > 0) {
        setSelectedWallet(data[0]);
      }
    } catch (error) {
      console.error("Error loading wallets:", error);
    }
  };

  const handleSubmit = async () => {
    if (!amount || !selectedCategory || !selectedWallet) {
      setError("Please fill in all required fields");
      setSuccess("");
      return;
    }

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      setError("Please enter a valid amount");
      setSuccess("");
      return;
    }

    // Add this validation check for expense transactions
    if (transactionType === "expense" && amountNum > selectedWallet.amount) {
      setError(
        `You only have $${selectedWallet.amount.toFixed(2)} in ${selectedWallet.name}. You can't spend $${amountNum.toFixed(2)}`
      );
      setSuccess("");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const uid = auth.currentUser.uid;
      const result = await createTransaction(
        uid,
        transactionType,
        parseFloat(amount),
        selectedCategory.id,
        description || `${selectedCategory.name} transaction`,
        selectedWallet.id
      );

      if (result.success) {
        setSuccess("Transaction added successfully! 🎉");
        setError("");

        setTimeout(() => {
          onTransactionAdded();
          setAmount("");
          setDescription("");
          setSelectedCategory(null);
          setSelectedWallet(null);
          setSuccess("");
          onClose();
        }, 3000);
      } else {
        setError(
          "Failed to add transaction: " + (result.error || "Unknown error")
        );
        setSuccess("");
      }
    } catch (error) {
      setError(
        "Something went wrong. Please check your internet connection and try again."
      );
      setSuccess("");
      console.error("Transaction creation error:", error);
    } finally {
      setLoading(false);
    }
  };

  const categories = CATEGORIES[transactionType] || [];

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-center bg-black p-6">
        <View className="bg-gray-900 rounded-2xl p-6 max-h-[90%]">
          {/* Header */}
          <View className="items-center mb-6">
            <Text className="text-white text-4xl font-monaextrabold">
              Add Transaction
            </Text>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Transaction Type Toggle */}
            <View className="flex-row mb-6 bg-black/30 rounded-2xl p-1">
              <TouchableOpacity
                onPress={() => {
                  setTransactionType("expense");
                  setSelectedCategory(null);
                }}
                activeOpacity={0.8}
                className={`flex-1 flex-row items-center justify-center py-3 gap-x-2 rounded-xl ${
                  transactionType === "expense" ? "bg-lime-400" : ""
                }`}
              >
                <ArrowUp 
                  size={20} 
                  stroke={transactionType === "expense" ? "#000000" : "#FFFFFF"} 
                  className="mr-2" 
                />
                <Text className={`font-monaextrabold ml-2 ${
                  transactionType === "expense" ? "text-black" : "text-white"
                }`}>
                  Expense
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setTransactionType("income");
                  setSelectedCategory(null);
                }}
                activeOpacity={0.8}
                className={`flex-1 flex-row items-center justify-center gap-x-2 py-3 rounded-xl ${
                  transactionType === "income" ? "bg-lime-400" : ""
                }`}
              >
                <ArrowDown 
                  size={20} 
                  stroke={transactionType === "income" ? "#000000" : "#FFFFFF"} 
                  className="mr-2" 
                />
                <Text className={`font-monaextrabold ml-2 ${
                  transactionType === "income" ? "text-black" : "text-white"
                }`}>
                  Income
                </Text>
              </TouchableOpacity>
            </View>

            {/* Amount Input */}
            <TextInput
              value={amount}
              onChangeText={setAmount}
              placeholder="Enter amount"
              placeholderTextColor="#888"
              keyboardType="numeric"
              className="border border-white text-white p-5 rounded-xl mb-4"
            />

            {/* Description Input */}
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Description (Optional)"
              placeholderTextColor="#888"
              multiline
              numberOfLines={2}
              className="border border-white text-white p-5 rounded-xl mb-6"
            />

            {/* Category Selection */}
            <View className="mb-4">
              <Text className="text-white text-lg font-monaextrabold mb-3">
                Category
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View className="flex-row gap-x-4">
                  {categories.map((category) => (
                    <TouchableOpacity
                      key={category.id}
                      onPress={() => setSelectedCategory(category)}
                      activeOpacity={0.8}
                      className={`p-5 rounded-xl min-w-[100px] items-center ${
                        selectedCategory?.id === category.id
                          ? "bg-lime-400"
                          : "bg-black/30"
                      }`}
                    >
                      <Text className="text-2xl mb-2">{category.icon}</Text>
                      <Text
                        className={`text-sm font-monaextrabold text-center ${
                          selectedCategory?.id === category.id
                            ? "text-black"
                            : "text-white"
                        }`}
                      >
                        {category.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>

            {/* Wallet Selection */}
            <View className="mb-6">
              <Text className="text-white text-lg font-monaextrabold mb-3">
                Wallet
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View className="flex-row gap-x-6">
                  {wallets.map((wallet) => (
                    <TouchableOpacity
                      key={wallet.id}
                      onPress={() => setSelectedWallet(wallet)}
                      activeOpacity={0.8}
                      className={`p-6 rounded-xl min-w-[120px] ${
                        selectedWallet?.id === wallet.id
                          ? "bg-lime-400"
                          : "bg-black/30"
                      }`}
                    >
                      <Text
                        className={`font-monaextrabold text-center ${
                          selectedWallet?.id === wallet.id
                            ? "text-black"
                            : "text-white"
                        }`}
                      >
                        {wallet.name}
                      </Text>
                      <Text
                        className={`text-sm text-center mt-1 ${
                          selectedWallet?.id === wallet.id
                            ? "text-black/70"
                            : "text-gray-400"
                        }`}
                      >
                        ${wallet.amount?.toFixed(2) || "0.00"}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>
          </ScrollView>

          {/* Action Buttons */}
          <View className="flex-row justify-between mt-4 gap-x-4">
            <TouchableOpacity
              onPress={onClose}
              onPressIn={() => setCancelPressed(true)}
              onPressOut={() => setCancelPressed(false)}
              activeOpacity={0.8}
              className={`rounded-2xl px-4 py-4 flex-1 mr-2 justify-center ${
                cancelPressed ? 'bg-lime-400' : 'bg-white'
              }`}
            >
              <Text className={`text-center font-bold ${
                cancelPressed ? 'text-black' : 'text-black'
              }`}>
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleSubmit}
              onPressIn={() => setAddPressed(true)}
              onPressOut={() => setAddPressed(false)}
              disabled={
                !amount || !selectedCategory || !selectedWallet || loading
              }
              activeOpacity={0.8}
              className={`rounded-2xl px-4 py-3 flex-1 ml-2 justify-center ${
                !amount || !selectedCategory || !selectedWallet
                  ? "bg-lime-700"
                  : addPressed 
                    ? "bg-lime-600" 
                    : "bg-lime-500"
              }`}
            >
              <Text className="text-black text-center font-bold">
                {loading ? "Adding..." : "Add Transaction"}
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

export default AddTransactionModal;