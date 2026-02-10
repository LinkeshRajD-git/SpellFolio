import Groq from 'groq-sdk';

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

/**
 * Extracts the first valid JSON object from AI output safely.
 */
function extractJSON(text) {
  try {
    const firstBrace = text.indexOf('{');
    const lastBrace = text.lastIndexOf('}');

    if (firstBrace === -1 || lastBrace === -1) {
      throw new Error('No JSON object found in AI response');
    }

    const jsonString = text.slice(firstBrace, lastBrace + 1);
    return JSON.parse(jsonString);
  } catch (err) {
    console.error('JSON parsing failed.');
    console.error('Raw AI Output:\n', text);
    throw err;
  }
}

/**
 * Generate ATS-optimized resume content using Groq AI
 */
export async function generateResumeContent(jobRole, rawInput) {
  try {
    const prompt = `
You are an expert ATS resume optimizer with years of experience in HR and recruitment.

Target Job Role: ${jobRole}

User's Resume Data:
${JSON.stringify(rawInput, null, 2)}

Your task is to transform this into ATS-optimized content. Generate:

1. **Professional Summary** (3-4 sentences, keyword-rich, tailored to the job role)
2. **Enhanced Experience** (rewrite each experience with strong action verbs, quantified achievements)
3. **Enhanced Projects** (highlight technologies, impact, and outcomes)
4. **Optimized Skills** (organized by category)

RULES:
- Start every bullet point with a strong action verb (Developed, Implemented, Engineered, Optimized, etc.)
- Keep bullets under 20 words
- Include metrics and numbers where possible (%, $, time saved, users impacted)
- Use industry-standard keywords for ${jobRole}
- ATS-readable format (no tables, graphics references)
- Professional tone

Return ONLY valid JSON with NO extra text. Format:
{
  "summary": "Professional summary here...",
  "experience": [
    {
      "company": "Company Name",
      "position": "Job Title", 
      "duration": "Start - End",
      "bullets": ["Achievement 1", "Achievement 2", "Achievement 3"]
    }
  ],
  "projects": [
    {
      "title": "Project Name",
      "technologies": "Tech stack used",
      "bullets": ["Impact point 1", "Impact point 2"]
    }
  ],
  "skills": {
    "technical": ["skill1", "skill2"],
    "soft": ["skill1", "skill2"],
    "tools": ["tool1", "tool2"]
  }
}
`;

    const response = await client.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: 'You are an expert ATS resume optimizer. Return only valid JSON, no explanations or markdown.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 2000,
    });

    const rawOutput = response.choices[0].message.content;
    return extractJSON(rawOutput);

  } catch (error) {
    console.error('Groq AI Error:', error);
    throw error;
  }
}

/**
 * Enhance a single section of the resume
 */
export async function enhanceSection(sectionType, content, jobRole) {
  try {
    const prompt = `
Enhance this ${sectionType} section for a ${jobRole} role. Make it ATS-optimized with:
- Strong action verbs
- Quantified achievements
- Industry keywords

Content to enhance:
${JSON.stringify(content)}

Return ONLY the enhanced content in the same JSON structure.
`;

    const response = await client.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        { role: 'system', content: 'You enhance resume content for ATS optimization. Return only JSON.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.3,
    });

    return extractJSON(response.choices[0].message.content);
  } catch (error) {
    console.error('Section enhancement error:', error);
    throw error;
  }
}
