import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { fetchUserTransactions } from "../../utils/transactionService";
import UpdateTransactionModal from "../../assets/components/UpdateTransactionModal";
import { getCategoryById } from "../../constants/categories";
import { auth } from "../../config/firebase";
import { useFocusEffect } from "@react-navigation/native";
import {
  UserRoundPen,
  ChevronLeft,
  ChevronRight,
  Settings,
  Lock,
  LogOut,
} from "lucide-react-native";

const Transaction = ({ refreshTrigger, onTransactionUpdated }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const handleTransactionPress = (transaction) => {
    setSelectedTransaction(transaction);
    setUpdateModalVisible(true);
  };

  const loadTransactions = async () => {
    try {
      setLoading(true);
      const uid = auth.currentUser?.uid;
      if (uid) {
        const data = await fetchUserTransactions(uid, 10);
        setTransactions(data);
      }
    } catch (error) {
      console.error("Error loading transactions:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  useEffect(() => {
    if (refreshTrigger) {
      loadTransactions();
    }
  }, [refreshTrigger]);

  useFocusEffect(
    React.useCallback(() => {
      loadTransactions();
    }, [])
  );

  const formatDate = (timestamp) => {
    if (!timestamp) return "Today";

    // Handle Firestore timestamp
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return "Today";
    if (diffDays === 2) return "Yesterday";
    if (diffDays <= 7) return `${diffDays - 1} days ago`;

    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center py-8">
        <ActivityIndicator size="large" color="#84cc16" />
        <Text className="text-gray-400 mt-2">Loading transactions...</Text>
      </View>
    );
  }

  if (transactions.length === 0) {
    return (
      <View className="flex-1 justify-center items-center py-8">
        <Text className="text-gray-400 text-center">
          No transactions yet.{"\n"}Add your first transaction!
        </Text>
      </View>
    );
  }

  return (
    <View>
      {transactions.map((transaction, index) => {
        const category = getCategoryById(
          transaction.type,
          transaction.category
        );
        const isIncome = transaction.type === "income";

        return (
          <TouchableOpacity
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.2)",
              borderRadius: 20,
            }}
            onPress={() => handleTransactionPress(transaction)}
            key={transaction.id}
            activeOpacity={0.7}
            className={`py-4 rounded-2xl px-3 flex items-center flex-row justify-between ${
              index < transactions.length - 1 ? "mb-3" : ""
            }`}
          >
            {/* Icon and Category Info */}
            <View className="flex-row items-center gap-x-4 flex-1">
              <View className="bg-white p-3 rounded-xl">
                <Text>{category.icon}</Text>
              </View>

              <View className="flex-1">
                <Text className="text-white text-lg font-monaextrabold">
                  {category.name}
                </Text>
                <Text className="text-gray-400 text-sm">
                  {transaction.description || formatDate(transaction.createdAt)}
                </Text>
              </View>
            </View>

            <View className="items-end">
              <Text
                className={`text-lg font-monaextrabold ${
                  isIncome ? "text-green-400" : "text-red-400"
                }`}
                style={{
                  color: isIncome ? "#34D399" : "#F87171",
                }}
              >
                {isIncome ? "+" : "-"} $
                {transaction.amount?.toFixed(2) || "0.00"}
              </Text>
              <Text className="text-gray-400 text-xs font-monaextrabold mt-1">
                {formatDate(transaction.createdAt)}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}

      <UpdateTransactionModal
        visible={updateModalVisible}
        onClose={() => {
          setUpdateModalVisible(false);
          setSelectedTransaction(null);
        }}
        onTransactionUpdated={() => {
          loadTransactions();
          onTransactionUpdated?.();
        }}
        transaction={selectedTransaction}
      />
    </View>
  );
};

export default Transaction;
