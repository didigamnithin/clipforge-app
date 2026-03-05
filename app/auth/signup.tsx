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
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { signUp, signInWithGoogle } from '@/hooks/useAuth';

export default function SignUp() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!fullName || !email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (password.length < 8) {
      Alert.alert('Error', 'Password must be at least 8 characters');
      return;
    }

    setLoading(true);
    try {
      await signUp(email, password, fullName);
      Alert.alert('Check your email', 'We sent you a confirmation link.', [
        { text: 'OK', onPress: () => router.replace('/auth/login') },
      ]);
    } catch (err: any) {
      Alert.alert('Sign Up Failed', err.message);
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
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View className="pt-14 px-6 pb-8">
            <TouchableOpacity onPress={() => router.back()} className="mb-6">
              <Ionicons name="arrow-back" size={24} color="#A0A0B8" />
            </TouchableOpacity>
            <Text className="text-white text-3xl font-bold mt-4">Start for free</Text>
            <Text className="text-[#A0A0B8] mt-2">Create your ClipForge account</Text>
          </View>

          <View className="flex-1 px-6 gap-4">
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

            <View className="gap-2">
              <Text className="text-[#A0A0B8] text-sm font-medium">Full Name</Text>
              <TextInput
                value={fullName}
                onChangeText={setFullName}
                placeholder="John Doe"
                placeholderTextColor="#6B6B80"
                className="bg-[#16213E] border border-[#2D2D44] rounded-xl px-4 py-4 text-white"
              />
            </View>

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

            <View className="gap-2">
              <Text className="text-[#A0A0B8] text-sm font-medium">Password</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Min. 8 characters"
                placeholderTextColor="#6B6B80"
                secureTextEntry
                className="bg-[#16213E] border border-[#2D2D44] rounded-xl px-4 py-4 text-white"
              />
            </View>

            <TouchableOpacity
              onPress={handleSignUp}
              disabled={loading}
              className="bg-[#7C3AED] rounded-2xl py-4 items-center mt-2"
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text className="text-white text-lg font-semibold">Create Account</Text>
              )}
            </TouchableOpacity>

            <Text className="text-[#6B6B80] text-xs text-center px-4">
              By signing up, you agree to our Terms of Service and Privacy Policy.
            </Text>

            <TouchableOpacity
              onPress={() => router.push('/auth/login')}
              className="items-center py-4"
            >
              <Text className="text-[#A0A0B8]">
                Already have an account?{' '}
                <Text className="text-[#7C3AED] font-semibold">Sign in</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}
