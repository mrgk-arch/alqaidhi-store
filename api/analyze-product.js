export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "GEMINI_API_KEY غير مضبوط في Vercel" });
  }

  try {
    const { imagesBase64 = [], category = "", brand = "" } = req.body || {};
    if (!Array.isArray(imagesBase64) || imagesBase64.length === 0) {
      return res.status(400).json({ error: "يرجى إرفاق صورة واحدة على الأقل" });
    }

 const imageParts = imagesBase64.slice(0, 2).map((dataUrl) => {
  const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/.exec(dataUrl);
  if (match) {
    return { inline_data: { mime_type: match[1], data: match[2] } };
  }
  return { inline_data: { mime_type: "image/jpeg", data: dataUrl } };
});

    const prompt = `أنت مساعد خبير لمتجر القيضي (عطور، بخور، عود، تجميل، عناية بالشعر والبشرة، حقائب، ملابس نوم نسائية، وأقمشة حرير).
القسم المختار: ${category || "غير محدد"}
الماركة المختارة: ${brand || "غير محددة"}

حلل صور المنتج بدقة وأعد JSON فقط بالمفاتيح التالية (بدون أي نص إضافي أو علامات markdown):
{
  "name": "اسم واضح ومختصر للمنتج بالعربية",
  "description": "وصف تسويقي جذاب ومختصر بالعربية يناسب متجر القيضي",
  "origin": "بلد الصنع أو المنشأ إن ظهر على العبوة أو عُرف بدقة، وإلا اكتب غير محدد",
  "details": "معلومات المنتج المختصرة (النوع، الحجم/الاستخدام، ملاحظات مهمة)"
}`;

    const geminiRes = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [...imageParts, { text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" },
        }),
      }
    );

   if (!geminiRes.ok) {
  const errText = await geminiRes.text();
  return res.status(502).json({
    error: `فشل الاتصال بـ Gemini (${geminiRes.status}): ${errText.slice(0, 240)}`,
  });
}

    const geminiData = await geminiRes.json();
    const rawText =
      geminiData?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";

    const parsed = JSON.parse(rawText);
    return res.status(200).json({
      name: parsed.name || "",
      description: parsed.description || "",
      origin: parsed.origin || "",
      details: parsed.details || "",
    });
  } catch (err) {
    return res.status(500).json({ error: "خطأ أثناء تحليل المنتج", details: String(err) });
  }
}