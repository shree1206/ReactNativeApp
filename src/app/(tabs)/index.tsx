import { View, Text } from "react-native";
import AppHeader from '../../../components/common/AppHeader';
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <View className="flex-1 bg-gray-50">
      <AppHeader title="Home" showBackButton={false} showNotification={true}
        showProfile={true} />

      <View className="flex-1 items-center justify-center bg-gray-50">
        <Text className="text-2xl font-bold text-gray-800">
          Home Screen
        </Text>
      </View>
    </View>
  );
}