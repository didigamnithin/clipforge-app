import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/services/supabase';
import { analyzeTranscriptForClips, transcribeAudio, ClipAnalysis } from '@/services/openai';

export interface VideoProject {
  id: string;
  user_id: string;
  title: string;
  original_url: string;
  duration: number;
  status: 'uploading' | 'processing' | 'completed' | 'failed';
  niche?: string;
  created_at: string;
  clips?: GeneratedClip[];
}

export interface GeneratedClip {
  id: string;
  project_id: string;
  start_time: number;
  end_time: number;
  hook: string;
  viral_score: number;
  caption: string;
  hashtags: string[];
  platform: string;
  export_url?: string;
  status: 'pending' | 'processing' | 'ready';
}

export function useProjects(userId: string) {
  return useQuery({
    queryKey: ['projects', userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('video_projects')
        .select('*, clips:generated_clips(*)')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as VideoProject[];
    },
    enabled: !!userId,
  });
}

export function useProject(projectId: string) {
  return useQuery({
    queryKey: ['project', projectId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('video_projects')
        .select('*, clips:generated_clips(*)')
        .eq('id', projectId)
        .single();

      if (error) throw error;
      return data as VideoProject;
    },
    enabled: !!projectId,
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      userId,
      title,
      fileUri,
      duration,
      niche,
    }: {
      userId: string;
      title: string;
      fileUri: string;
      duration: number;
      niche?: string;
    }) => {
      // 1. Create project record
      const { data: project, error: projectError } = await supabase
        .from('video_projects')
        .insert({
          user_id: userId,
          title,
          duration,
          niche,
          status: 'processing',
          original_url: fileUri,
        })
        .select()
        .single();

      if (projectError) throw projectError;

      return project;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['projects', variables.userId] });
    },
  });
}

export function useAnalyzeVideo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      projectId,
      audioBase64,
      duration,
      niche,
    }: {
      projectId: string;
      audioBase64: string;
      duration: number;
      niche?: string;
    }): Promise<ClipAnalysis> => {
      // 1. Transcribe audio
      const transcript = await transcribeAudio(audioBase64);

      // 2. Analyze for clips
      const analysis = await analyzeTranscriptForClips(transcript, duration, niche);

      // 3. Save clips to database
      const clipsToInsert = analysis.clips.map((clip) => ({
        project_id: projectId,
        start_time: clip.startTime,
        end_time: clip.endTime,
        hook: clip.hook,
        viral_score: clip.viralScore,
        caption: clip.caption,
        hashtags: clip.hashtags,
        platform: clip.platform,
        status: 'ready',
      }));

      const { error: clipsError } = await supabase
        .from('generated_clips')
        .insert(clipsToInsert);

      if (clipsError) throw clipsError;

      // 4. Update project status
      await supabase
        .from('video_projects')
        .update({ status: 'completed' })
        .eq('id', projectId);

      return analysis;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['project', variables.projectId] });
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ projectId, userId }: { projectId: string; userId: string }) => {
      const { error } = await supabase
        .from('video_projects')
        .delete()
        .eq('id', projectId);

      if (error) throw error;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['projects', variables.userId] });
    },
  });
}
