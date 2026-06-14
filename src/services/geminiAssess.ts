import * as FileSystem from 'expo-file-system';

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

interface AssessmentResult {
  score: number;
  feedback: string;
}

async function imageToBase64(uri: string): Promise<string> {
  try {
    const base64 = await FileSystem.readAsStringAsync(uri, {
      encoding: FileSystem.EncodingType.Base64,
    });
    return base64;
  } catch (error) {
    throw new Error('Failed to read image file');
  }
}

export async function assessDrawing(
  apiKey: string,
  originalImageUri: string,
  userDrawingUri: string
): Promise<AssessmentResult> {
  try {
    const [originalBase64, userBase64] = await Promise.all([
      imageToBase64(originalImageUri),
      imageToBase64(userDrawingUri),
    ]);

    const prompt = `You are an art teacher assessing a student's drawing attempt. 

Compare the student's drawing (second image) with the original artwork piece (first image).

Provide:
1. A score from 1-10 based on:
   - Accuracy of shapes and proportions
   - Color matching (if applicable)
   - Line quality and technique
   - Overall composition

2. Constructive feedback (2-3 sentences) highlighting:
   - What they did well
   - Specific areas to improve
   - One actionable tip

Format your response EXACTLY as:
SCORE: [number]
FEEDBACK: [your feedback text]`;

    const requestBody = {
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inline_data: {
                mime_type: 'image/jpeg',
                data: originalBase64,
              },
            },
            {
              inline_data: {
                mime_type: 'image/jpeg',
                data: userBase64,
              },
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 500,
      },
    };

    const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'API request failed');
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      throw new Error('No response from AI');
    }

    const scoreMatch = text.match(/SCORE:\s*(\d+)/i);
    const feedbackMatch = text.match(/FEEDBACK:\s*(.+)/is);

    const score = scoreMatch ? parseInt(scoreMatch[1], 10) : 5;
    const feedback = feedbackMatch ? feedbackMatch[1].trim() : text;

    return {
      score: Math.min(10, Math.max(1, score)),
      feedback,
    };
  } catch (error: any) {
    console.error('Gemini assessment error:', error);
    throw new Error(error.message || 'Failed to assess drawing');
  }
}
