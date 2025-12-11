import { NextRequest, NextResponse } from "next/server";
import FormData from "form-data";
import fetch from "node-fetch";

export const config = {
  api: { bodyParser: false }
};

export async function POST(req: NextRequest) {
  try {
    const data = await req.formData();
    const file = data.get("file") as File;
    const payload = JSON.parse(data.get("payload") as string);

    const formData = new FormData();
    formData.append("file", Buffer.from(await file.arrayBuffer()), file.name);
    formData.append("payload", JSON.stringify(payload));

    // Replace with your n8n webhook URL
    const n8nWebhookUrl = "https://your-n8n-instance.com/webhook/generate-exam";

    const response = await fetch(n8nWebhookUrl, { method: "POST", body: formData });
    const result = await response.json();

    if (!result.pdfUrl) {
      return NextResponse.json({ success: false, error: "No PDF URL returned from n8n" });
    }

    return NextResponse.json({ success: true, pdfUrl: result.pdfUrl });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
