import Replicate from "replicate";
import { NextRequest, NextResponse } from "next/server";

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN!,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      prompt,
      task = "text_to_video",
      resolution = "1080p",
      duration = 6,
      aspect_ratio = "16:9",
      fps = 25,
      camera_motion = "none",
      generate_audio = true,
      model = "pro",
      image_url,
    } = body;

    if (!prompt) {
      return NextResponse.json({ error: "Prompt requis" }, { status: 400 });
    }

    const modelId =
      model === "fast"
        ? "lightricks/ltx-2.3-fast"
        : "lightricks/ltx-2.3-pro";

    const input: Record<string, unknown> = {
      prompt,
      resolution,
      duration,
      aspect_ratio,
      fps,
      camera_motion,
      generate_audio,
    };

    if (modelId.includes("pro")) {
      input.task = task;
    }

    if (image_url && (task === "image_to_video" || model === "fast")) {
      input.image = image_url;
    }

    // Create async prediction for polling
    const prediction = await replicate.predictions.create({
      model: modelId,
      input,
    });

    return NextResponse.json({
      id: prediction.id,
      status: prediction.status,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Erreur inconnue";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
