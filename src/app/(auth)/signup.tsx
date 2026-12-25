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

export default function SignupScreen() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignup = () => {
    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      Alert.alert('Required', 'Please fill all fields.');
      return;
    }

    if (password.length < 8) {
      Alert.alert('Invalid Password', 'Password must be at least 8 characters.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Password Mismatch', 'Passwords do not match.');
      return;
    }

    // Connect your registration API here.
    Alert.alert('Success', 'Registration form validated.', [
      {
        text: 'Continue',
        onPress: () => router.replace('/'),
      },
    ]);
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Register to get started"
    >
      <View className="gap-4">

        <View>
          <Text className="mb-2 font-semibold text-gray-700">
            Full Name
          </Text>
          <TextInput
            className="rounded-xl border border-gray-200 bg-white px-4 py-4"
            placeholder="Enter your name"
            value={name}
            onChangeText={setName}
          />
        </View>

        <View>
          <Text className="mb-2 font-semibold text-gray-700">
            Email Address
          </Text>
          <TextInput
            className="rounded-xl border border-gray-200 bg-white px-4 py-4"
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View>
          <Text className="mb-2 font-semibold text-gray-700">
            Password
          </Text>
          <TextInput
            className="rounded-xl border border-gray-200 bg-white px-4 py-4"
            placeholder="Create password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <View>
          <Text className="mb-2 font-semibold text-gray-700">
            Confirm Password
          </Text>
          <TextInput
            className="rounded-xl border border-gray-200 bg-white px-4 py-4"
            placeholder="Confirm password"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
        </View>

        <TouchableOpacity
          onPress={handleSignup}
          className="mt-3 items-center rounded-xl bg-blue-600 py-4"
        >
          <Text className="font-bold text-white">
            Create Account
          </Text>
        </TouchableOpacity>

        <View className="mt-3 flex-row justify-center">
          <Text className="text-gray-500">
            Already have an account?{' '}
          </Text>

          <TouchableOpacity onPress={() => router.replace('/')}>
            <Text className="font-bold text-blue-600">
              Login
            </Text>
          </TouchableOpacity>
        </View>

      </View>
    </AuthLayout>
  );
}