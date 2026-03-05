import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/hooks/useAuth';
import { useProjects } from '@/hooks/useClips';
import { ProjectCard } from '@/components/clips/ProjectCard';

export default function Dashboard() {
  const { user } = useAuth();
  const { data: projects, isLoading, refetch } = useProjects(user?.id ?? '');

  const stats = {
    totalProjects: projects?.length ?? 0,
    totalClips: projects?.reduce((acc, p) => acc + (p.clips?.length ?? 0), 0) ?? 0,
    processing: projects?.filter((p) => p.status === 'processing').length ?? 0,
  };

  return (
    <LinearGradient colors={['#0A0A0A', '#0F0F1E']} className="flex-1">
      <ScrollView
        contentContainerStyle={{ paddingBottom: 20 }}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={refetch} tintColor="#7C3AED" />}
      >
        {/* Header */}
        <View className="pt-14 px-6 pb-6">
          <Text className="text-[#A0A0B8] text-sm">Good to see you back,</Text>
          <Text className="text-white text-2xl font-bold mt-1">
            {user?.user_metadata?.full_name?.split(' ')[0] ?? 'Creator'} 👋
          </Text>
        </View>

        {/* Stats */}
        <View className="px-6 flex-row gap-3 mb-6">
          {[
            { label: 'Projects', value: stats.totalProjects, icon: 'videocam', color: '#7C3AED' },
            { label: 'Clips', value: stats.totalClips, icon: 'film', color: '#F59E0B' },
            { label: 'Processing', value: stats.processing, icon: 'reload', color: '#10B981' },
          ].map((stat) => (
            <View
              key={stat.label}
              className="flex-1 bg-[#16213E] rounded-2xl p-4 items-center gap-1"
            >
              <Ionicons name={stat.icon as any} size={24} color={stat.color} />
              <Text className="text-white text-xl font-bold">{stat.value}</Text>
              <Text className="text-[#6B6B80] text-xs">{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Quick Upload CTA */}
        <TouchableOpacity
          onPress={() => router.push('/(tabs)/upload')}
          className="mx-6 mb-6 bg-[#7C3AED] rounded-2xl p-5 flex-row items-center justify-between"
        >
          <View>
            <Text className="text-white font-bold text-lg">Upload New Video</Text>
            <Text className="text-purple-200 text-sm mt-1">Get viral clips in minutes</Text>
          </View>
          <View className="bg-white/20 rounded-full p-3">
            <Ionicons name="add" size={24} color="#fff" />
          </View>
        </TouchableOpacity>

        {/* Recent Projects */}
        <View className="px-6">
          <Text className="text-white text-lg font-bold mb-4">Recent Projects</Text>
          {isLoading ? (
            <View className="items-center py-12">
              <Ionicons name="reload" size={32} color="#7C3AED" />
              <Text className="text-[#A0A0B8] mt-2">Loading projects...</Text>
            </View>
          ) : projects?.length === 0 ? (
            <View className="items-center py-12 bg-[#16213E] rounded-2xl">
              <Ionicons name="videocam-outline" size={48} color="#6B6B80" />
              <Text className="text-white font-semibold mt-4">No projects yet</Text>
              <Text className="text-[#6B6B80] text-sm mt-2 text-center px-8">
                Upload your first video and let AI find your viral moments
              </Text>
              <TouchableOpacity
                onPress={() => router.push('/(tabs)/upload')}
                className="mt-4 bg-[#7C3AED] rounded-xl px-6 py-3"
              >
                <Text className="text-white font-semibold">Upload Video</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View className="gap-3">
              {projects?.slice(0, 5).map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onPress={() => router.push(`/clip/${project.id}`)}
                />
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
