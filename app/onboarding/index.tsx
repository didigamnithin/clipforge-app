import { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Dimensions,
  ViewToken,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    icon: 'videocam',
    title: 'Upload Any Video',
    subtitle: 'Drop your long-form video, podcast, or webinar. We handle the rest.',
    color: '#7C3AED',
  },
  {
    id: '2',
    icon: 'sparkles',
    title: 'AI Finds Viral Moments',
    subtitle: 'Our AI scans every second and surfaces your top 5 most shareable clips.',
    color: '#F59E0B',
  },
  {
    id: '3',
    icon: 'share-social',
    title: 'Export & Go Viral',
    subtitle: 'Download clips formatted perfectly for TikTok, Reels, and YouTube Shorts.',
    color: '#10B981',
  },
];

export default function Onboarding() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems[0]) {
        setCurrentIndex(viewableItems[0].index ?? 0);
      }
    }
  ).current;

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      router.push('/auth/signup');
    }
  };

  return (
    <LinearGradient colors={['#0A0A0A', '#0F0F1E']} className="flex-1">
      {/* Logo */}
      <View className="items-center pt-16 pb-4">
        <View className="flex-row items-center gap-2">
          <Ionicons name="cut" size={28} color="#7C3AED" />
          <Text className="text-white text-2xl font-bold">ClipForge</Text>
        </View>
      </View>

      {/* Slides */}
      <FlatList
        ref={flatListRef}
        data={slides}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        renderItem={({ item }) => (
          <View style={{ width }} className="items-center justify-center px-8 flex-1">
            <View
              style={{ backgroundColor: item.color + '20' }}
              className="w-32 h-32 rounded-full items-center justify-center mb-8"
            >
              <Ionicons name={item.icon as any} size={64} color={item.color} />
            </View>
            <Text className="text-white text-3xl font-bold text-center mb-4">
              {item.title}
            </Text>
            <Text className="text-[#A0A0B8] text-lg text-center leading-relaxed">
              {item.subtitle}
            </Text>
          </View>
        )}
      />

      {/* Dots */}
      <View className="flex-row justify-center gap-2 mb-6">
        {slides.map((_, index) => (
          <View
            key={index}
            className={`h-2 rounded-full transition-all ${
              index === currentIndex ? 'w-8 bg-[#7C3AED]' : 'w-2 bg-[#2D2D44]'
            }`}
          />
        ))}
      </View>

      {/* Buttons */}
      <View className="px-6 pb-12 gap-3">
        <TouchableOpacity
          onPress={handleNext}
          className="bg-[#7C3AED] rounded-2xl py-4 items-center"
        >
          <Text className="text-white text-lg font-semibold">
            {currentIndex === slides.length - 1 ? 'Get Started Free' : 'Next'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push('/auth/login')}
          className="py-4 items-center"
        >
          <Text className="text-[#A0A0B8] text-base">
            Already have an account? <Text className="text-[#7C3AED] font-semibold">Sign in</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}
