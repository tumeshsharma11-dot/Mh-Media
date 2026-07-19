import express from 'express';
import path from 'path';
import fs from 'fs';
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

Incorporate real-time market insights, up-to-date industry trends, and search grounding data to make the strategy extremely relevant and current.

Structure your response into 4 distinct, clearly defined sections using Markdown:
1. **PRESTIGE BRAND POSITIONING** (Unique value prop, visual direction, aesthetic advice)
2. **HIGH-CONVERTING DIGITAL ARCHITECTURE** (Website recommendations, performance benchmarks, core features)
3. **SEO & DOMINANCE BLUEPRINT** (Organic search strategies, key keywords topics, web vital improvements)
4. **AI & AUTOMATION ADVANTAGES** (How they can leverage custom LLMs or chatbots to streamline ops and improve conversions)

Write in a highly professional, authoritative, and sophisticated tone. Avoid generic advice or fluff. Be specific to their industry. Keep the response concise but packed with high-value actionable guidance.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error('No strategy text generated from Gemini.');
    }

    // Extract search grounding chunks
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    const searchSources = chunks
      ? chunks
          .map((c: any) => c.web)
          .filter((w: any) => w && w.uri)
          .map((w: any) => ({ title: w.title, uri: w.uri }))
      : [];

    res.json({ strategy: text, sources: searchSources });
  } catch (error: any) {
    console.error('Error generating strategy:', error);
    res.status(500).json({ error: error.message || 'Failed to generate digital growth strategy.' });
  }
});

// File storage configuration for contact requests
const CONTACTS_FILE = path.join(__dirname, 'contacts.json');

function readContacts() {
  try {
    if (fs.existsSync(CONTACTS_FILE)) {
      const data = fs.readFileSync(CONTACTS_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error reading contacts:', error);
  }
  return [];
}

function writeContacts(contacts: any[]) {
  try {
    fs.writeFileSync(CONTACTS_FILE, JSON.stringify(contacts, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing contacts:', error);
  }
}

// POST API to submit contact request
app.post('/api/contact', (req: express.Request, res: express.Response) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required.' });
    }
    const contacts = readContacts();
    const newContact = {
      id: Date.now().toString(),
      name,
      email,
      message: message || '',
      submittedAt: new Date().toISOString(),
    };
    contacts.push(newContact);
    writeContacts(contacts);
    res.json({ success: true, contact: newContact });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to submit contact.' });
  }
});

// GET API to retrieve contact requests (for admin/lead portal)
app.get('/api/contact', (req: express.Request, res: express.Response) => {
  try {
    const contacts = readContacts();
    // Return them sorted by submittedAt descending
    contacts.sort((a: any, b: any) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
    res.json({ contacts });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to retrieve contacts.' });
  }
});

// DELETE API to delete/archive a contact request
app.delete('/api/contact/:id', (req: express.Request, res: express.Response) => {
  try {
    const { id } = req.params;
    let contacts = readContacts();
    const filtered = contacts.filter((c: any) => c.id !== id);
    if (contacts.length === filtered.length) {
      return res.status(404).json({ error: 'Contact not found.' });
    }
    writeContacts(filtered);
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to delete contact.' });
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
