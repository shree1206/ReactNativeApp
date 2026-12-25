import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AuthLayout from '../../components/auth/AuthLayout';

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Required', 'Please enter email and password.');
      return;
    }
    router.replace('/(tabs)');
  };

  return (
    <AuthLayout
      title="Welcome Back!"
      subtitle="Login to continue to your account"
    >
      <View className="gap-5">

        {/* Email */}
        <View>
          <Text className="mb-2 font-semibold text-gray-700">
            Email Address
          </Text>

          <View className="flex-row items-center rounded-xl border border-gray-200 bg-white px-4">
            <Ionicons name="mail-outline" size={20} color="#9CA3AF" />

            <TextInput
              className="flex-1 px-3 py-4 text-gray-900"
              placeholder="Enter your email"
              placeholderTextColor="#9CA3AF"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>
        </View>

        {/* Password */}
        <View>
          <Text className="mb-2 font-semibold text-gray-700">
            Password
          </Text>

          <View className="flex-row items-center rounded-xl border border-gray-200 bg-white px-4">
            <Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" />

            <TextInput
              className="flex-1 px-3 py-4 text-gray-900"
              placeholder="Enter your password"
              placeholderTextColor="#9CA3AF"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                size={21}
                color="#9CA3AF"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Forgot Password */}
        <TouchableOpacity
          className="self-end"
          onPress={() => router.push('/(auth)/forgot-password')}
        >
          <Text className="font-semibold text-blue-600">
            Forgot Password?
          </Text>
        </TouchableOpacity>

        {/* Login Button */}
        <TouchableOpacity
          onPress={handleLogin}
          className="items-center rounded-xl bg-blue-600 py-4"
        >
          <Text className="font-bold text-white text-base">
            Login
          </Text>
        </TouchableOpacity>

        {/* Signup */}
        <View className="mt-4 flex-row justify-center">
          <Text className="text-gray-500">
            Don't have an account?{' '}
          </Text>

          <TouchableOpacity
            onPress={() => router.push('/(auth)/signup')}
          >
            <Text className="font-bold text-blue-600">
              Sign Up
            </Text>
          </TouchableOpacity>
        </View>

      </View>
    </AuthLayout>
  );
}