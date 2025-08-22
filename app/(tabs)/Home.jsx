import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { ArrowDown, ArrowUp, Search, Plus } from "lucide-react-native";
import { useFocusEffect } from "expo-router";
import CardButton from "../../assets/components/buttons/CardButton";
import Navbar from "../../assets/components/Navbar";
import Transaction from "../../assets/components/Transaction";
import AddTransactionModal from "../../assets/components/AddTransactionModal";
import { auth } from "../../config/firebase";
import { getTransactionSummary } from "../../utils/transactionService";
import { fetchUserWallets } from "../../utils/walletService";

const Home = () => {
  const [userName, setUserName] = useState("");
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [refreshCounter, setRefreshCounter] = useState(0);

  const loadData = async () => {
    try {
      const uid = auth.currentUser?.uid;
      const displayName = auth.currentUser?.displayName;
      if (!uid) return;

      setUserName(displayName || "User");

      // Get transaction summary for income/expense
      const summary = await getTransactionSummary(uid);
      setIncome(summary.totalIncome);
      setExpense(summary.totalExpense);

      // Get total wallet balance
      const wallets = await fetchUserWallets(uid);
      const totalWalletBalance = wallets.reduce(
        (acc, wallet) => acc + (wallet.amount || 0),
        0
      );
      setBalance(totalWalletBalance);
    } catch (err) {
      console.error("Error loading data:", err);
    } finally {
      setLoading(false);
    }
  };

  // Load data when component mounts
  useEffect(() => {
    loadData();
  }, []);

  // Refresh data every time the screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadData();
    }, [])
  );

  const handleTransactionAdded = () => {
    loadData(); 
    setRefreshCounter((prev) => prev + 1);
  };

  return (
    <View className="flex-1">
      <LinearGradient
        colors={["#184204", "#1C2008", "#0B0C0B"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="flex-1 pt-14 px-4 pb-24"
      >
        <ScrollView 
          className="flex-1"
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* Header */}
          <View className="flex flex-row mb-4 justify-between items-center">
            <View>
              <Text className="text-gray-300 font-mona text-xl">Hello,</Text>
              <Text className="text-white font-monaextrabold text-3xl">
                {userName}
              </Text>
            </View>
            <TouchableOpacity className="bg-lime-400 p-3 rounded-full">
              <Search strokeWidth={2} />
            </TouchableOpacity>
          </View>

          {/* Card */}
          <LinearGradient
            colors={["#A8CD21", "#E6F7AA", "#BCD942"]}
            className="rounded-full p-6 mb-4"
            start={{ x: 1, y: 1 }}
            end={{ x: 0, y: 0 }}
            style={{ borderRadius: 30 }}
          >
            <View className="flex-row justify-between items-center mb-2">
              <View className="flex-row items-center -ml-2">
                <Image
                  source={require("../../assets/images/logo.png")}
                  style={{ width: 50, height: 50 }}
                  contentFit="contain"
                />
                <Text className="text-black font-monaextrabold text-3xl">
                  PayPuls
                </Text>
              </View>
              <CardButton title="Card details" />
            </View>

            <Text className="text-gray-600 text-md font-light ml-1 mb-2">
              Total Balance
            </Text>
            <Text className="text-black text-5xl font-monaextrabold">
              $ {loading ? "..." : balance.toFixed(2)}
            </Text>

            {/* Buttons */}
            <View className="flex-row justify-between mt-6">
              <View className="flex-col items-center gap-y-2">
                <View className="flex-row bg-white rounded-full gap-x-2 items-center px-5 py-2">
                  <ArrowDown size={16} />
                  <Text className="font-monaextrabold text-sm">Income</Text>
                </View>
                <Text>$ {income.toFixed(2)}</Text>
              </View>

              <View className="flex-col items-center gap-y-2">
                <View className="flex-row bg-white rounded-full gap-x-2 items-center px-5 py-2">
                  <ArrowUp size={16} />
                  <Text className="font-monaextrabold text-sm">Expense</Text>
                </View>
                <Text>$ {expense.toFixed(2)}</Text>
              </View>
            </View>
          </LinearGradient>

          {/* Transactions */}
          <View className="mb-20 flex-1">
            <View className="mb-4">
              <Text className="text-white font-monaextrabold text-lg">
                Recent Transactions
              </Text>
            </View>
            <View className="flex-1">
              <Transaction
                refreshTrigger={refreshCounter}
                onTransactionUpdated={loadData}
              />
            </View>
          </View>
        </ScrollView>

        {/* + Button */}
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          className="absolute bottom-[10rem] right-6 bg-lime-400 p-5 rounded-full z-50 shadow-lg"
        >
          <Plus size={28} color="#000" />
        </TouchableOpacity>

        {/* Bottom Navigation */}
        <View className="absolute bottom-5 left-4 right-4">
          <Navbar />
        </View>

        {/* Add Transaction Modal */}
        <AddTransactionModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          onTransactionAdded={handleTransactionAdded}
        />
      </LinearGradient>
    </View>
  );
};

export default Home;