/**
 * Parse Uploaded Resume API
 * Extracts text from uploaded PDF or plain text and uses AI to enhance it
 */

import { generateResumeContent } from '@/lib/services/aiService';
import { calculateATSScore } from '@/lib/services/atsService';
import { detectSkillGaps, generateSuggestions } from '@/lib/services/improvementService';
import { getTopRecommendations } from '@/lib/services/companyService';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Groq API key not configured.' });
  }

  try {
    const { resumeText, jobRole } = req.body;

    if (!resumeText || !resumeText.trim()) {
      return res.status(400).json({ error: 'Resume text is required' });
    }

    const targetRole = jobRole || 'Software Engineer';

    // Create a raw input structure from the pasted/uploaded text
    const rawInput = {
      personalDetails: { jobRole: targetRole, summary: '' },
      education: [],
      experience: [{ company: 'Extracted', position: '', description: resumeText }],
      projects: [],
      skills: { technical: '', soft: '' },
      extras: {},
    };

    // STEP 1: Generate AI-enhanced content from the uploaded text
    console.log('🚀 Enhancing uploaded resume for:', targetRole);
    const aiContent = await generateResumeContent(targetRole, rawInput);

    // STEP 2: Calculate ATS Score
    const atsResult = calculateATSScore(targetRole, aiContent);

    // STEP 3: Detect skill gaps
    const skillGaps = detectSkillGaps(targetRole, aiContent);

    // STEP 4: Generate improvement suggestions
    const suggestions = generateSuggestions(atsResult, skillGaps);

    // STEP 5: Get company match predictions
    const companyMatches = getTopRecommendations(targetRole, aiContent, atsResult.totalScore, 5);

    // Build enhanced resume structure
    const enhanced = {
      personalDetails: {
        fullName: '',
        email: '',
        phone: '',
        linkedinUrl: '',
        githubUrl: '',
        portfolio: '',
        address: '',
        jobRole: targetRole,
        photo: null,
        summary: aiContent.summary || '',
      },
      education: [],
      experience: (aiContent.experience || []).map((exp) => ({
        id: Date.now() + Math.random(),
        company: exp.company || '',
        position: exp.position || '',
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        description: exp.bullets?.join('\n• ') || '',
      })),
      projects: (aiContent.projects || []).map((proj) => ({
        id: Date.now() + Math.random(),
        title: proj.title || '',
        description: proj.bullets?.join('\n• ') || '',
        technologies: proj.technologies || '',
        link: '',
      })),
      skills: {
        technical: Array.isArray(aiContent.skills?.technical) ? aiContent.skills.technical.join(', ') : (aiContent.skills?.technical || ''),
        soft: Array.isArray(aiContent.skills?.soft) ? aiContent.skills.soft.join(', ') : (aiContent.skills?.soft || ''),
        tools: Array.isArray(aiContent.skills?.tools) ? aiContent.skills.tools.join(', ') : (aiContent.skills?.tools || ''),
        languages: '',
      },
      extras: {},
    };

    return res.status(200).json({
      success: true,
      enhanced,
      ats: {
        score: atsResult.totalScore,
        grade: atsResult.grade,
        breakdown: atsResult.breakdown,
        details: atsResult.details,
      },
      skillGaps: {
        missing: skillGaps.missingSkills,
        present: skillGaps.presentSkills,
        coverage: skillGaps.coveragePercent,
      },
      suggestions,
      companyMatches,
      message: `✨ Uploaded resume enhanced! ATS Score: ${atsResult.totalScore}/100 (${atsResult.grade})`,
    });
  } catch (error) {
    console.error('❌ Upload enhance error:', error);

    if (error.message?.includes('401')) {
      return res.status(401).json({ error: 'Invalid Groq API key.' });
    }
    if (error.message?.includes('429')) {
      return res.status(429).json({ error: 'API rate limit reached. Please wait and try again.' });
    }

    return res.status(500).json({
      error: 'Failed to enhance uploaded resume',
      details: error.message,
    });
  }
}
