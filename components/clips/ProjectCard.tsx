import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { VideoProject } from '@/hooks/useClips';

interface Props {
  project: VideoProject;
  onPress: () => void;
}

const STATUS_CONFIG = {
  uploading: { label: 'Uploading', color: '#F59E0B', icon: 'cloud-upload' },
  processing: { label: 'Processing', color: '#3B82F6', icon: 'reload' },
  completed: { label: 'Completed', color: '#10B981', icon: 'checkmark-circle' },
  failed: { label: 'Failed', color: '#EF4444', icon: 'close-circle' },
};

export function ProjectCard({ project, onPress }: Props) {
  const status = STATUS_CONFIG[project.status];
  const clipCount = project.clips?.length ?? 0;
  const durationMin = Math.floor(project.duration / 60);

  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-[#16213E] rounded-2xl p-4 flex-row items-center gap-4"
    >
      {/* Thumbnail placeholder */}
      <View className="w-16 h-16 bg-[#7C3AED]/20 rounded-xl items-center justify-center">
        <Ionicons name="videocam" size={28} color="#7C3AED" />
      </View>

      {/* Info */}
      <View className="flex-1">
        <Text className="text-white font-semibold" numberOfLines={1}>
          {project.title}
        </Text>
        <View className="flex-row items-center gap-3 mt-1">
          <View className="flex-row items-center gap-1">
            <Ionicons name={status.icon as any} size={12} color={status.color} />
            <Text style={{ color: status.color }} className="text-xs">{status.label}</Text>
          </View>
          {clipCount > 0 && (
            <Text className="text-[#6B6B80] text-xs">{clipCount} clips</Text>
          )}
          {durationMin > 0 && (
            <Text className="text-[#6B6B80] text-xs">{durationMin}m</Text>
          )}
        </View>
      </View>

      <Ionicons name="chevron-forward" size={16} color="#6B6B80" />
    </TouchableOpacity>
  );
}
