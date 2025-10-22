import { NextResponse } from "next/server";
import lighthouse from "@lighthouse-web3/sdk";

export const runtime = "nodejs"; // Ensures proper file handling

export async function POST(req: Request) {
  try {
    console.log("📩 Upload API route hit");

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ success: false, error: "No file uploaded" }, { status: 400 });
    }

    // ✅ Using your real Lighthouse API key directly
    const apiKey = "9c16817b.2b30aa647d6f458e94a70edbfccc0c15";

    console.log("🚀 Uploading to Lighthouse...");

    const fileBuffer = Buffer.from(await file.arrayBuffer());

    // Upload file to Lighthouse
    const response = await lighthouse.uploadBuffer(fileBuffer, apiKey);

    console.log("✅ Lighthouse upload complete:", response);

    const cid = response?.data?.Hash;
    const fileURL = `https://gateway.lighthouse.storage/ipfs/${cid}`;

    return NextResponse.json(
      {
        success: true,
        hash: cid,
        url: fileURL,
        message: "File uploaded successfully to Lighthouse!",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("❌ Upload error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Unknown error occurred" },
      { status: 500 }
    );
  }
}
