import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";
import AddWalletModal from "../../assets/components/AddWalletModal";
import UpdateWalletModal from "../../assets/components/UpdateWalletModal";
import { fetchUserWallets } from "../../utils/walletService";
import Navbar from "../../assets/components/Navbar";
import { auth } from "../../config/firebase";
import { useRouter, useFocusEffect } from "expo-router";
import { Plus, ChevronRight, ChevronLeft } from "lucide-react-native";

const Wallet = () => {
  const [wallets, setWallets] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [selectedWallet, setSelectedWallet] = useState(null);

  const loadWallets = async () => {
    try {
      setLoading(true);
      const uid = auth.currentUser.uid;
      const data = await fetchUserWallets(uid);
      setWallets(data);
    } catch (error) {
      console.error("Error loading wallets:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWallets();
  }, []);

  const totalBalance = wallets.reduce((acc, w) => acc + (w.amount || 0), 0);

  const handleWalletPress = (wallet) => {
    setSelectedWallet(wallet);
    setUpdateModalVisible(true);
  };

  const handleCloseUpdateModal = () => {
    setUpdateModalVisible(false);
    setSelectedWallet(null);
  };

  const handleWalletAdded = () => {
    loadWallets(); 
  };

  const handleWalletUpdated = () => {
    loadWallets(); 
  };

  return (
    <View className="flex-1 bg-black">
      <LinearGradient
        colors={["#184204", "#1C2008", "#0B0C0B"]}
        className="flex-1 pt-14 px-4"
      >
        {/* Navigate Back Button */}
        <TouchableOpacity
          onPress={() => router.replace("/(tabs)/Home")}
          className="absolute left-5 top-12 p-3 rounded-2xl flex justify-center z-[999] items-center bg-lime-400"
        >
          <ChevronLeft stroke="#000000" size={23} strokeWidth={4} />
        </TouchableOpacity>

        {/* Balance */}
        <View className="z-10">
          <View className="items-center justify-center mt-10">
            {loading ? (
              <View className="items-center">
                <ActivityIndicator size="large" color="#84cc16" />
                <Text className="text-gray-400 text-md mt-3 font-monaextrabold">
                  Loading...
                </Text>
              </View>
            ) : (
              <>
                <Text className="text-white text-6xl font-monaextrabold">
                  $ {totalBalance.toFixed(2)}
                </Text>
                <Text className="text-gray-400 text-md mt-3 font-monaextrabold">
                  Total Balance
                </Text>
              </>
            )}
          </View>
        </View>

        <View
          style={{ backgroundColor: "rgba(0, 0, 0, 0.5)", borderRadius: 25 }}
          className="absolute bottom-0 left-0 right-0 rounded-t-3xl pt-6 h-[80%]"
        >
          <ScrollView className="px-5">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-white text-2xl font-monaextrabold">
                My Wallets
              </Text>
              <TouchableOpacity
                className="bg-lime-400 rounded-full p-3 justify-center"
                onPress={() => setAddModalVisible(true)}
                disabled={loading}
                style={{ opacity: loading ? 0.5 : 1 }}
              >
                <Plus stroke="#000000" strokeWidth={3} />
              </TouchableOpacity>
            </View>

            {loading ? (
              <View className="flex-1 justify-center items-center mt-20">
                <ActivityIndicator size="large" color="#84cc16" />
                <Text className="text-gray-400 text-center mt-4">
                  Loading wallets...
                </Text>
              </View>
            ) : wallets.length === 0 ? (
              <Text className="text-gray-400 text-center mt-10">
                No wallets yet
              </Text>
            ) : (
              wallets.map((wallet) => (
                <TouchableOpacity
                  key={wallet.id}
                  onPress={() => handleWalletPress(wallet)}
                  className="flex-row items-center justify-between py-3 px-2 mb-3 bg-black/40 rounded-xl"
                >
                  <View className="flex-row items-center gap-x-4">
                    {wallet.iconUrl ? (
                      <Image
                        source={{ uri: wallet.iconUrl }}
                        style={{ width: 50, height: 50, borderRadius: 12 }}
                        contentFit="cover"
                      />
                    ) : (
                      <View
                        style={{
                          width: 50,
                          height: 50,
                          borderRadius: 12,
                          backgroundColor: "#374151",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Text className="text-white text-lg font-bold">
                          {wallet.name.charAt(0).toUpperCase()}
                        </Text>
                      </View>
                    )}
                    <View>
                      <Text className="text-white text-xl font-monaextrabold">
                        {wallet.name}
                      </Text>
                      <Text className="text-gray-400 text-lg">
                        $ {wallet.amount?.toFixed(2) ?? "0.00"}
                      </Text>
                    </View>
                  </View>
                  <ChevronRight size={25} stroke="#FFFFFF" />
                </TouchableOpacity>
              ))
            )}
          </ScrollView>
          {/* Bottom Navigation */}
          <View className="absolute bottom-5 left-4 right-4">
            <Navbar />
          </View>
        </View>

        {/* Add Wallet Modal */}
        <AddWalletModal
          visible={addModalVisible}
          onClose={() => setAddModalVisible(false)}
          onWalletAdded={handleWalletAdded}
        />

        {/* Update Wallet Modal */}
        <UpdateWalletModal
          visible={updateModalVisible}
          onClose={handleCloseUpdateModal}
          onWalletUpdated={handleWalletUpdated}
          wallet={selectedWallet}
        />
      </LinearGradient>
    </View>
  );
};

export default Wallet;