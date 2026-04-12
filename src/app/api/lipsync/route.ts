import Replicate from "replicate";
import { NextRequest, NextResponse } from "next/server";

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN!,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      portrait_image,
      audio_url,
      model = "sadtalker",
      expression_scale = 1.0,
      pose_style = 0,
      face_enhance = true,
    } = body;

    if (!portrait_image) {
      return NextResponse.json({ error: "Portrait image is required" }, { status: 400 });
    }

    if (!audio_url) {
      return NextResponse.json({ error: "Audio URL is required" }, { status: 400 });
    }

    let modelId: `${string}/${string}`;
    let input: Record<string, unknown>;

    if (model === "omnihuman") {
      // OmniHuman-1 on Replicate
      modelId = "lightricks/omnihuman-1";
      input = {
        image: portrait_image,
        audio: audio_url,
        num_inference_steps: 16,
        guidance_scale: 2.5,
        resolution: 768,
        fps: 25,
      };
    } else {
      // SadTalker on Replicate
      modelId = "cjwbw/sadtalker";
      input = {
        source_image: portrait_image,
        driven_audio: audio_url,
        expression_scale,
        pose_style,
        enhancer: face_enhance ? "gfpgan" : undefined,
        still_mode: false,
        preprocess: "crop",
        batch_size: 2,
      };
    }

    const prediction = await replicate.predictions.create({
      model: modelId,
      input,
    });

    return NextResponse.json({
      id: prediction.id,
      status: prediction.status,
      model,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
