import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import AuthLayout from '../../../components/auth/AuthLayout';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');

  const handleReset = () => {
    if (!email.trim()) {
      Alert.alert('Required', 'Please enter your email address.');
      return;
    }

    // Connect password reset API here.
    Alert.alert(
      'Request Submitted',
      'If an account exists for this email, you will receive password reset instructions.',
      [
        {
          text: 'OK',
          onPress: () => router.replace('/'),
        },
      ]
    );
  };

  return (
    <AuthLayout
      title="Forgot Password?"
      subtitle="Enter your registered email to reset your password"
    >
      <View className="gap-5">

        <View>
          <Text className="mb-2 font-semibold text-gray-700">
            Email Address
          </Text>

          <TextInput
            className="rounded-xl border border-gray-200 bg-white px-4 py-4"
            placeholder="Enter your registered email"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <TouchableOpacity
          onPress={handleReset}
          className="items-center rounded-xl bg-blue-600 py-4"
        >
          <Text className="font-bold text-white">
            Send Reset Instructions
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.replace('/')}
          className="items-center py-3"
        >
          <Text className="font-semibold text-blue-600">
            Back to Login
          </Text>
        </TouchableOpacity>

      </View>
    </AuthLayout>
  );
}