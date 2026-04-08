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
      image_url,
      model = "flux-schnell",
      width = 1024,
      height = 1024,
      num_outputs = 1,
    } = body;

    if (!prompt) {
      return NextResponse.json({ error: "Prompt requis" }, { status: 400 });
    }

    let modelId: `${string}/${string}`;
    let input: Record<string, unknown>;

    switch (model) {
      case "flux-dev":
        modelId = "black-forest-labs/flux-dev";
        input = {
          prompt,
          width,
          height,
          num_outputs,
          guidance: 3.5,
          num_inference_steps: 28,
        };
        break;
      case "flux-pro":
        modelId = "black-forest-labs/flux-1.1-pro";
        input = {
          prompt,
          width,
          height,
          aspect_ratio: "1:1",
        };
        break;
      case "sdxl-lightning":
        modelId = "bytedance/sdxl-lightning-4step";
        input = {
          prompt,
          width,
          height,
          num_outputs,
        };
        break;
      default:
        modelId = "black-forest-labs/flux-schnell";
        input = {
          prompt,
          width,
          height,
          num_outputs,
          go_fast: true,
        };
    }

    // If image_url provided, use image-to-image with FLUX
    if (image_url) {
      input.image = image_url;
      input.prompt_strength = 0.6;
    }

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
