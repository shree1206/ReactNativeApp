import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-[#f5f6fa]">
      <View className="flex-1 items-center justify-center p-5">
        <Text className="text-[28px] font-bold text-[#172554]">
          Welcome to MyApp
        </Text>

        <Text className="mt-2.5 text-base text-[#64748b]">
          My first React Native application
        </Text>

        <TouchableOpacity className="mt-[25px] rounded-[10px] bg-[#2563eb] px-[35px] py-[14px]">
          <Text className="text-base font-bold text-white">
            Get Started
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}