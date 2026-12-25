import { View, Text, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export default function AuthLayout({
  title,
  subtitle,
  children,
}: AuthLayoutProps) {
  return (
    <KeyboardAvoidingView
      className="flex-1 bg-gray-50"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerClassName="flex-grow justify-center px-6 py-10"
        keyboardShouldPersistTaps="handled"
      >
        <View className="mb-8 items-center">
          <View className="h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 mb-5">
            <Text className="text-3xl font-bold text-white">SK</Text>
          </View>

          <Text className="text-3xl font-bold text-gray-900">
            {title}
          </Text>

          <Text className="mt-2 text-center text-gray-500">
            {subtitle}
          </Text>
        </View>

        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}