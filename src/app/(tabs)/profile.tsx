import { View, Text } from 'react-native';
import AppHeader from '../../../components/common/AppHeader';

export default function ProfileScreen() {
  return (
    <View className="flex-1 bg-gray-50">
      <AppHeader title="My Profile" showBackButton={true} showNotification={true}
        showProfile={true} />
      <View className="flex-1 items-center justify-center bg-gray-50">
        <Text className="text-2xl font-bold text-gray-800">
          Profile Screen
        </Text>
      </View>
    </View>
  );
}