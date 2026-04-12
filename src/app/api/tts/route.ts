import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text, voiceId, provider = "edge", pitch = 0, speed = 1.0 } = body;

    if (!text) {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }

    // For ElevenLabs TTS
    if (provider === "elevenlabs") {
      const apiKey = process.env.ELEVENLABS_API_KEY;
      if (!apiKey) {
        return NextResponse.json(
          { error: "ElevenLabs API key not configured. Set ELEVENLABS_API_KEY env var." },
          { status: 500 }
        );
      }

      const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "xi-api-key": apiKey,
          },
          body: JSON.stringify({
            text,
            model_id: "eleven_multilingual_v2",
            voice_settings: {
              stability: 0.5,
              similarity_boost: 0.75,
              style: 0.0,
              use_speaker_boost: true,
            },
          }),
        }
      );

      if (!response.ok) {
        const err = await response.text();
        return NextResponse.json({ error: `ElevenLabs error: ${err}` }, { status: 500 });
      }

      const audioBuffer = await response.arrayBuffer();
      const base64Audio = Buffer.from(audioBuffer).toString("base64");

      return NextResponse.json({
        audio: `data:audio/mpeg;base64,${base64Audio}`,
        provider: "elevenlabs",
        duration_estimate: text.split(/\s+/).length / (2.5 * speed),
      });
    }

    // For Edge TTS (simulated - returns placeholder info for frontend)
    // In production, this would use edge-tts Python package or similar
    const estimatedDuration = text.split(/\s+/).length / (2.5 * speed);

    return NextResponse.json({
      audio: null,
      provider: "edge",
      voiceId,
      text,
      pitch,
      speed,
      duration_estimate: estimatedDuration,
      message: "Edge TTS: audio will be generated server-side. Configure ELEVENLABS_API_KEY for full TTS.",
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
