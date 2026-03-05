import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as DocumentPicker from 'expo-document-picker';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { useCreateProject, useAnalyzeVideo } from '@/hooks/useClips';

const NICHES = [
  'Business', 'Tech', 'Fitness', 'Finance', 'Education',
  'Comedy', 'Podcast', 'Marketing', 'Food', 'Travel',
];

export default function Upload() {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [selectedNiche, setSelectedNiche] = useState('');
  const [selectedFile, setSelectedFile] = useState<{ name: string; uri: string; size: number } | null>(null);
  const [step, setStep] = useState<'select' | 'configure' | 'processing'>('select');

  const createProject = useCreateProject();
  const analyzeVideo = useAnalyzeVideo();

  const isProcessing = createProject.isPending || analyzeVideo.isPending;

  const pickVideo = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['video/*', 'audio/*'],
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        setSelectedFile({
          name: asset.name,
          uri: asset.uri,
          size: asset.size ?? 0,
        });
        setTitle(asset.name.replace(/\.[^.]+$/, ''));
        setStep('configure');
      }
    } catch {
      Alert.alert('Error', 'Failed to pick file');
    }
  };

  const handleProcess = async () => {
    if (!selectedFile || !title) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setStep('processing');
    try {
      const project = await createProject.mutateAsync({
        userId: user!.id,
        title,
        fileUri: selectedFile.uri,
        duration: 0,
        niche: selectedNiche,
      });

      // Note: In production, audio extraction and transcription
      // happen server-side via Supabase Edge Functions
      Alert.alert(
        'Processing Started! 🎬',
        'Your video is being analyzed. We\'ll notify you when your clips are ready.',
        [{ text: 'OK', onPress: () => router.push('/(tabs)') }]
      );
    } catch (err: any) {
      Alert.alert('Error', err.message);
      setStep('configure');
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <LinearGradient colors={['#0A0A0A', '#0F0F1E']} className="flex-1">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="pt-14 px-6 pb-8">
          <Text className="text-white text-2xl font-bold">Upload Video</Text>
          <Text className="text-[#A0A0B8] mt-1">AI will find your best clips</Text>
        </View>

        <View className="px-6 gap-6">
          {/* File Picker */}
          {step === 'select' ? (
            <TouchableOpacity
              onPress={pickVideo}
              className="border-2 border-dashed border-[#7C3AED] rounded-2xl p-10 items-center gap-3"
            >
              <View className="w-20 h-20 bg-[#7C3AED]/20 rounded-full items-center justify-center">
                <Ionicons name="cloud-upload" size={40} color="#7C3AED" />
              </View>
              <Text className="text-white font-bold text-lg">Select Video or Podcast</Text>
              <Text className="text-[#A0A0B8] text-sm text-center">
                MP4, MOV, MP3, M4A supported{'\n'}Up to 2GB
              </Text>
              <View className="bg-[#7C3AED] rounded-xl px-6 py-3 mt-2">
                <Text className="text-white font-semibold">Browse Files</Text>
              </View>
            </TouchableOpacity>
          ) : (
            <>
              {/* Selected File */}
              <View className="bg-[#16213E] rounded-2xl p-4 flex-row items-center gap-4">
                <View className="bg-[#7C3AED]/20 rounded-xl p-3">
                  <Ionicons name="videocam" size={24} color="#7C3AED" />
                </View>
                <View className="flex-1">
                  <Text className="text-white font-semibold" numberOfLines={1}>
                    {selectedFile?.name}
                  </Text>
                  <Text className="text-[#6B6B80] text-sm">
                    {formatFileSize(selectedFile?.size ?? 0)}
                  </Text>
                </View>
                <TouchableOpacity onPress={() => { setStep('select'); setSelectedFile(null); }}>
                  <Ionicons name="close-circle" size={24} color="#6B6B80" />
                </TouchableOpacity>
              </View>

              {/* Title */}
              <View className="gap-2">
                <Text className="text-[#A0A0B8] text-sm font-medium">Project Title</Text>
                <TextInput
                  value={title}
                  onChangeText={setTitle}
                  placeholder="e.g. My Podcast Episode 42"
                  placeholderTextColor="#6B6B80"
                  className="bg-[#16213E] border border-[#2D2D44] rounded-xl px-4 py-4 text-white"
                />
              </View>

              {/* Niche */}
              <View className="gap-2">
                <Text className="text-[#A0A0B8] text-sm font-medium">Content Niche (optional)</Text>
                <View className="flex-row flex-wrap gap-2">
                  {NICHES.map((niche) => (
                    <TouchableOpacity
                      key={niche}
                      onPress={() => setSelectedNiche(niche === selectedNiche ? '' : niche)}
                      className={`px-4 py-2 rounded-full border ${
                        selectedNiche === niche
                          ? 'bg-[#7C3AED] border-[#7C3AED]'
                          : 'border-[#2D2D44]'
                      }`}
                    >
                      <Text
                        className={selectedNiche === niche ? 'text-white font-medium' : 'text-[#A0A0B8]'}
                      >
                        {niche}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* What you'll get */}
              <View className="bg-[#16213E] rounded-2xl p-4 gap-3">
                <Text className="text-white font-semibold">What you'll get:</Text>
                {[
                  '✂️ Top 5 viral clip moments identified',
                  '📝 Auto-generated captions for each clip',
                  '#️⃣ Relevant hashtags per platform',
                  '📱 Formatted for TikTok, Reels & Shorts',
                ].map((item) => (
                  <Text key={item} className="text-[#A0A0B8] text-sm">{item}</Text>
                ))}
              </View>

              {/* Process Button */}
              <TouchableOpacity
                onPress={handleProcess}
                disabled={isProcessing}
                className="bg-[#7C3AED] rounded-2xl py-4 items-center"
              >
                {isProcessing ? (
                  <View className="flex-row items-center gap-2">
                    <ActivityIndicator color="#fff" size="small" />
                    <Text className="text-white font-semibold">Analyzing video...</Text>
                  </View>
                ) : (
                  <View className="flex-row items-center gap-2">
                    <Ionicons name="sparkles" size={20} color="#fff" />
                    <Text className="text-white text-lg font-semibold">Find My Viral Clips</Text>
                  </View>
                )}
              </TouchableOpacity>
            </>
          )}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
