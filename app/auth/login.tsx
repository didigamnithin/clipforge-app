import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { signIn, signInWithGoogle } from '@/hooks/useAuth';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      await signIn(email, password);
      router.replace('/(tabs)');
    } catch (err: any) {
      Alert.alert('Login Failed', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#0A0A0A', '#0F0F1E']} className="flex-1">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        {/* Header */}
        <View className="pt-14 px-6 pb-8">
          <TouchableOpacity onPress={() => router.back()} className="mb-6">
            <Ionicons name="arrow-back" size={24} color="#A0A0B8" />
          </TouchableOpacity>
          <View className="flex-row items-center gap-2 mb-2">
            <Ionicons name="cut" size={24} color="#7C3AED" />
            <Text className="text-white text-xl font-bold">ClipForge</Text>
          </View>
          <Text className="text-white text-3xl font-bold mt-4">Welcome back</Text>
          <Text className="text-[#A0A0B8] mt-2">Sign in to continue creating viral clips</Text>
        </View>

        {/* Form */}
        <View className="flex-1 px-6 gap-4">
          {/* Google Sign In */}
          <TouchableOpacity
            onPress={signInWithGoogle}
            className="flex-row items-center justify-center gap-3 border border-[#2D2D44] rounded-2xl py-4"
          >
            <Ionicons name="logo-google" size={20} color="#fff" />
            <Text className="text-white font-semibold">Continue with Google</Text>
          </TouchableOpacity>

          <View className="flex-row items-center gap-4">
            <View className="flex-1 h-px bg-[#2D2D44]" />
            <Text className="text-[#6B6B80]">or</Text>
            <View className="flex-1 h-px bg-[#2D2D44]" />
          </View>

          {/* Email */}
          <View className="gap-2">
            <Text className="text-[#A0A0B8] text-sm font-medium">Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              placeholderTextColor="#6B6B80"
              keyboardType="email-address"
              autoCapitalize="none"
              className="bg-[#16213E] border border-[#2D2D44] rounded-xl px-4 py-4 text-white"
            />
          </View>

          {/* Password */}
          <View className="gap-2">
            <Text className="text-[#A0A0B8] text-sm font-medium">Password</Text>
            <View className="bg-[#16213E] border border-[#2D2D44] rounded-xl px-4 py-4 flex-row items-center">
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor="#6B6B80"
                secureTextEntry={!showPassword}
                className="flex-1 text-white"
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? 'eye-off' : 'eye'}
                  size={20}
                  color="#6B6B80"
                />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity className="self-end">
            <Text className="text-[#7C3AED] text-sm">Forgot password?</Text>
          </TouchableOpacity>

          {/* Sign In Button */}
          <TouchableOpacity
            onPress={handleLogin}
            disabled={loading}
            className="bg-[#7C3AED] rounded-2xl py-4 items-center mt-2"
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white text-lg font-semibold">Sign In</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/auth/signup')}
            className="items-center py-4"
          >
            <Text className="text-[#A0A0B8]">
              Don't have an account?{' '}
              <Text className="text-[#7C3AED] font-semibold">Sign up free</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}
