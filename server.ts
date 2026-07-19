import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// Lazy-initialize Gemini API client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// API Route for AI Growth Strategy Generator
app.post('/api/generate-strategy', async (req: express.Request, res: express.Response) => {
  try {
    const { industry, challenges, goals } = req.body;
    
    if (!industry || !challenges) {
      return res.status(400).json({ error: 'Industry and challenges are required.' });
    }

    const ai = getGeminiClient();
    
    const prompt = `You are an elite Digital Growth Consultant for MH Media Solutions, a prestigious digital agency.
Generate a bespoke, highly strategic digital brand blueprint for a client with the following details:
- Industry: ${industry}
- Key Pain Points/Challenges: ${challenges}
- Strategic Goals: ${goals || 'Scale brand presence and generate premium organic traffic.'}

Structure your response into 4 distinct, clearly defined sections using Markdown:
1. **PRESTIGE BRAND POSITIONING** (Unique value prop, visual direction, aesthetic advice)
2. **HIGH-CONVERTING DIGITAL ARCHITECTURE** (Website recommendations, performance benchmarks, core features)
3. **SEO & DOMINANCE BLUEPRINT** (Organic search strategies, key keywords topics, web vital improvements)
4. **AI & AUTOMATION ADVANTAGES** (How they can leverage custom LLMs or chatbots to streamline ops and improve conversions)

Write in a highly professional, authoritative, and sophisticated tone. Avoid generic advice or fluff. Be specific to their industry. Keep the response concise but packed with high-value actionable guidance.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
    });

    const text = response.text;
    if (!text) {
      throw new Error('No strategy text generated from Gemini.');
    }

    res.json({ strategy: text });
  } catch (error: any) {
    console.error('Error generating strategy:', error);
    res.status(500).json({ error: error.message || 'Failed to generate digital growth strategy.' });
  }
});

// Serve static assets in production
const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath));

// Fallback to index.html for SPA router
app.get('*', (req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (req.path.startsWith('/api')) {
    return next();
  }
  res.sendFile(path.join(distPath, 'index.html'));
});

// Port configuration (Vite runs on 3000 in dev, backend runs on 3001. In prod, backend runs on 3000)
const isProd = process.env.NODE_ENV === 'production';
const PORT = isProd ? 3000 : 3001;

app.listen(PORT, () => {
  console.log(`Express server running in ${isProd ? 'production' : 'development'} on port ${PORT}`);
});
