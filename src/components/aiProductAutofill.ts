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

  if (!response.ok) {
    throw new Error("تعذر تحليل الصور تلقائياً");
  }

  return response.json();
}