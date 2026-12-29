export interface AiProductAutofillResult {
  name?: string;
  description?: string;
  origin?: string;
  details?: string;
}

export async function analyzeProductImages(params: {
  imagesBase64: string[];
  category: string;
  brand: string;
}): Promise<AiProductAutofillResult> {
const response = await fetch("/api/analyze-product", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });

    const text = await response.text();
    let data: any = {};
    try {
      data = JSON.parse(text);
    } catch {
      data = { error: text };
    }

   if (!response.ok) {
      const detail = data?.details ? ` — ${String(data.details).slice(0, 200)}` : "";
      throw new Error(
        `${data?.error || data?.message || `HTTP ${response.status}`}${detail}`
      );
    }

    return data;
}