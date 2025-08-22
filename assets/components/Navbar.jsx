import { useState, useEffect } from "react";
import { View, TouchableOpacity } from "react-native";
import { useRouter, usePathname } from "expo-router";
import { House, ChartColumnBig, Wallet, User } from "lucide-react-native";

const icons = [
  { id: "home", icon: House, route: "/(tabs)/Home" },
  { id: "chart", icon: ChartColumnBig, route: "/(tabs)/Chart" },
  { id: "wallet", icon: Wallet, route: "/(tabs)/Wallet" },
  { id: "user", icon: User, route: "/(tabs)/Profile" },
];

const Navbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [active, setActive] = useState("home");

  useEffect(() => {
    const basePath = pathname.split('/').filter(Boolean).join('/');
    const matchingIcon = icons.find(icon => {
      const iconPath = icon.route.replace('/(tabs)/', '');
      return basePath === iconPath;
    });
    
    if (matchingIcon) {
      setActive(matchingIcon.id);
    }
  }, [pathname]);

  const handlePress = (id, route) => {
    setActive(id); 
    router.push(route);
  };

  return (
    <View className="flex-row items-center p-3 px-3 gap-x-5 mx-4 mb-4 bg-black bg-opacity-60 rounded-full">
      {icons.map(({ id, icon: Icon, route }) => {
        const isActive = active === id;
        return (
          <TouchableOpacity
            key={id}
            onPress={() => handlePress(id, route)}
            className={`flex-1 items-center rounded-full py-4 ${
              isActive ? "bg-lime-400" : "bg-[#222222]"
            }`}
          >
            <Icon stroke={isActive ? "#000000" : "#FFFFFF80"} />
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default Navbar;