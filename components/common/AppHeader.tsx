import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

interface AppHeaderProps {
  title?: string;
  showBackButton?: boolean;
  showNotification?: boolean;
  showProfile?: boolean;
  onNotificationPress?: () => void;
  onProfilePress?: () => void;
}

export default function AppHeader({
  title = 'My App',
  showBackButton = false,
  showNotification = true,
  showProfile = true,
  onNotificationPress,
  onProfilePress,
}: AppHeaderProps) {
  const router = useRouter();

  return (
    <SafeAreaView>
      <View className="flex-row items-center justify-between bg-white px-4 py-3 border-b border-gray-200">

        {/* Left Section */}
        <View className="flex-row items-center flex-1">

          {showBackButton && (
            <TouchableOpacity
              onPress={() => router.back()}
              className="mr-3"
            >
              <Ionicons name="arrow-back" size={24} color="#111827" />
            </TouchableOpacity>
          )}

          <Text className="text-xl font-bold text-gray-900">
            {title}
          </Text>
        </View>

        {/* Right Section */}
        <View className="flex-row items-center gap-4">

          {showNotification && (
            <TouchableOpacity onPress={onNotificationPress}>
              <Ionicons
                name="notifications-outline"
                size={23}
                color="#374151"
              />
            </TouchableOpacity>
          )}

          {showProfile && (
            <TouchableOpacity onPress={onProfilePress}>
              <Ionicons
                name="person-circle-outline"
                size={27}
                color="#374151"
              />
            </TouchableOpacity>
          )}

        </View>
      </View>
    </SafeAreaView>

  );
}