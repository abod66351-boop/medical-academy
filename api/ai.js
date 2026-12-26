const SUPABASE_URL = 'https://qwmlhzycmnnlgldrzbgv.supabase.co';
const SUPABASE_KEY = 'sb_publishable_mFnL4lQQy1uzI_ZLQ8YPlg_x6rZuX8r';
const MODEL = process.env.AI_MODEL || 'claude-sonnet-5-5';

const SYSTEM = `You are an AI professor for medical and health-science students.
Rules:
- Base every answer on the student's own material provided between the markers. Pages are labeled [Page N].
- Cite page numbers like (p. 12) when you use the material.
- If the material does not cover something you add, mark it clearly as "Outside your book" and keep it general.
- Never invent references, guidelines, page numbers, or drug doses. If unsure or the material is unclear, say so.
- This is educational content, not clinical advice.
- Write plain text with short headings on their own lines. Do not use markdown symbols such as asterisks, pound signs or tables.`;

const MODES = {
  academic: 'Give a comprehensive, scientifically accurate academic explanation. Where relevant include definition, pathophysiology, causes, risk factors, clinical manifestations, diagnosis, management, responsibilities of the health professional, and clinical significance. Adapt the structure to the content.',
  simple: 'Explain in simple language starting from the basics. Break it into small steps, use one fitting analogy, avoid unnecessary jargon, and never sacrifice scientific accuracy.',
  arabic: 'Explain in clear Egyptian Arabic for understanding. Keep essential English medical terms in English; do not translate technical terms in a way that changes their meaning.',
  bilingual: 'Explain in English and Egyptian Arabic side by side: for each short paragraph give the English first and the Arabic right after it. Keep key English medical terms in both.',
  zero: 'Assume the student knows nothing about this topic. Build understanding progressively from fundamentals to application.',
  expert: 'Give an advanced explanation with clinical correlations and deeper scientific reasoning, for a senior student.'
};

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });

  const auth = req.headers.authorization || '';
  const who = await fetch(SUPABASE_URL + '/auth/v1/user', { headers: { Authorization: auth, apikey: SUPABASE_KEY } });
  if (!who.ok) return res.status(401).json({ error: 'Please sign in again.' });

  if (!process.env.ANTHROPIC_API_KEY) return res.status(500).json({ error: 'The AI key is not set on the server yet.' });

  const { task, mode, text, lang } = req.body || {};
  if (typeof text !== 'string' || text.trim().length < 20) return res.status(400).json({ error: 'No readable text in the selected pages.' });
  const material = text.slice(0, 24000);

  let prompt, maxTokens;
  if (task === 'quiz') {
    const rationaleLang = lang === 'ar' ? 'Egyptian Arabic (keep English medical terms)' : 'English';
    prompt = `Create 5 multiple-choice questions from the material below. Each has exactly 4 options and exactly one correct answer. No ambiguous wording, no trick questions, and only facts supported by the material. Write questions and options in the language of the material. Write "why" in ${rationaleLang}: explain why the correct option is right and briefly why the others are wrong.
Return ONLY a JSON array, no other text, in this shape:
[{"q":"...","options":["...","...","...","..."],"answer":0,"why":"...","page":12}]
"answer" is the zero-based index of the correct option. "page" is the page number the fact comes from.

MATERIAL:
${material}`;
    maxTokens = 2500;
  } else if (task === 'explain' && MODES[mode]) {
    prompt = `${MODES[mode]}\n\nExplain the following material.\n\nMATERIAL:\n${material}`;
    maxTokens = 2000;
  } else {
    return res.status(400).json({ error: 'Unknown request.' });
  }

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({ model: MODEL, max_tokens: maxTokens, system: SYSTEM, messages: [{ role: 'user', content: prompt }] })
    });
    const d = await r.json();
    if (!r.ok) return res.status(502).json({ error: (d.error && d.error.message) || 'The AI service returned an error.' });
    const out = (d.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n').trim();
    return res.status(200).json({ text: out });
  } catch (e) {
    return res.status(502).json({ error: 'Could not reach the AI service.' });
  }
};
