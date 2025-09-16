import type { NextApiRequest, NextApiResponse } from "next";
import { buildSarcasticPrompt } from "../../utils/sarcasticPrompt";

type Data = { reply: string };

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data | { error: string }>
) {
  if (req.method !== "POST")
    return res.status(405).json({ error: "Method not allowed" });

  const { message } = req.body;
  if (!message || typeof message !== "string")
    return res.status(400).json({ error: "Missing message" });

  try {
    const messages = buildSarcasticPrompt(message);

    const token = process.env.GITHUB_TOKEN;
    if (!token)
      return res.status(500).json({ error: "GitHub API key not configured" });

    // Call GitHub Models API
    const response = await fetch(
      "https://models.inference.ai.azure.com/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini", // change to the exact model you have access to
          messages: messages,
          max_tokens: 200,
          temperature: 0.9,
        }),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      console.error("GitHub Models error:", error);
      return res.status(500).json({ error: "AI service error" });
    }

    const data = await response.json();

    const reply =
      data.choices?.[0]?.message?.content || "DumbAI is too busy napping.";

    const htmlReply = reply.replace(/\n/g, "<br/>");

    return res.status(200).json({ reply: htmlReply });
  } catch (err: any) {
    console.error("GitHub Models error", err);
    return res.status(500).json({ error: "AI service error" });
  }
}
