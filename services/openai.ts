const OPENAI_API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY!;

export interface ClipAnalysis {
  clips: {
    startTime: number;
    endTime: number;
    hook: string;
    viralScore: number;
    caption: string;
    hashtags: string[];
    platform: 'tiktok' | 'reels' | 'shorts' | 'all';
  }[];
  summary: string;
  totalDuration: number;
}

export interface TranscriptSegment {
  text: string;
  startTime: number;
  endTime: number;
}

export async function analyzeTranscriptForClips(
  transcript: TranscriptSegment[],
  videoDuration: number,
  niche?: string
): Promise<ClipAnalysis> {
  const transcriptText = transcript
    .map((s) => `[${s.startTime}s-${s.endTime}s]: ${s.text}`)
    .join('\n');

  const systemPrompt = `You are a viral content expert specializing in short-form video.
Analyze video transcripts and identify the most engaging 15-60 second clips for TikTok, Instagram Reels, and YouTube Shorts.

For each clip you identify:
- Pick moments with strong hooks, emotional peaks, surprising facts, or actionable advice
- Prefer moments that work standalone without context
- Score virality 1-10 based on: hook strength, shareability, emotional resonance
- Generate a compelling caption under 150 chars
- Suggest 5 relevant hashtags

Return JSON matching the ClipAnalysis schema.`;

  const userPrompt = `Video duration: ${videoDuration} seconds
Niche: ${niche || 'general'}

Transcript:
${transcriptText}

Find the top 5 most viral clip moments. Return as JSON:
{
  "clips": [
    {
      "startTime": number,
      "endTime": number,
      "hook": "Why this clip is viral",
      "viralScore": number,
      "caption": "Instagram caption",
      "hashtags": ["tag1", "tag2"],
      "platform": "all" | "tiktok" | "reels" | "shorts"
    }
  ],
  "summary": "Brief content summary"
}`;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.statusText}`);
  }

  const data = await response.json();
  const parsed = JSON.parse(data.choices[0].message.content);

  return {
    ...parsed,
    totalDuration: videoDuration,
  };
}

export async function generateCaption(
  clipHook: string,
  platform: string,
  niche?: string
): Promise<string> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'user',
          content: `Write a viral ${platform} caption for this clip hook: "${clipHook}".
Niche: ${niche || 'general'}.
Keep it under 150 chars. Include a call to action. Return only the caption text.`,
        },
      ],
      temperature: 0.8,
    }),
  });

  const data = await response.json();
  return data.choices[0].message.content;
}

export async function transcribeAudio(audioBase64: string): Promise<TranscriptSegment[]> {
  const formData = new FormData();
  const blob = new Blob(
    [Uint8Array.from(atob(audioBase64), (c) => c.charCodeAt(0))],
    { type: 'audio/mp4' }
  );
  formData.append('file', blob, 'audio.mp4');
  formData.append('model', 'whisper-1');
  formData.append('response_format', 'verbose_json');
  formData.append('timestamp_granularities[]', 'segment');

  const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Transcription failed: ${response.statusText}`);
  }

  const data = await response.json();
  return data.segments.map((seg: { text: string; start: number; end: number }) => ({
    text: seg.text,
    startTime: seg.start,
    endTime: seg.end,
  }));
}
