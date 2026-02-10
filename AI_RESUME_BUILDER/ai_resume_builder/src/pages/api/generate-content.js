/**
 * Enhanced Resume Generation API
 * Uses AI service + ATS scoring + Skill gaps + Company matching
 */

import { generateResumeContent } from '@/lib/services/aiService';
import { calculateATSScore } from '@/lib/services/atsService';
import { detectSkillGaps, generateSuggestions } from '@/lib/services/improvementService';
import { getTopRecommendations } from '@/lib/services/companyService';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: 'Groq API key not configured. Add GROQ_API_KEY to your .env.local file.',
    });
  }

  try {
    const resumeData = req.body;
    const { personalDetails, education, experience, projects, skills, extras } = resumeData;

    const jobRole = personalDetails?.jobRole || 'Software Engineer';

    // Prepare raw input for AI
    const rawInput = {
      personalDetails,
      education: education?.filter(e => e.institution),
      experience: experience?.filter(e => e.company),
      projects: projects?.filter(p => p.title),
      skills,
      extras
    };

    // STEP 1: Generate AI-enhanced content
    console.log('🚀 Generating AI content for:', jobRole);
    const aiContent = await generateResumeContent(jobRole, rawInput);

    // STEP 2: Calculate ATS Score
    const atsResult = calculateATSScore(jobRole, aiContent);
    console.log('📊 ATS Score:', atsResult.totalScore, atsResult.grade);

    // STEP 3: Detect skill gaps
    const skillGaps = detectSkillGaps(jobRole, aiContent);
    console.log('🔍 Skill Coverage:', skillGaps.coveragePercent + '%');

    // STEP 4: Generate improvement suggestions
    const suggestions = generateSuggestions(atsResult, skillGaps);

    // STEP 5: Get company match predictions
    const companyMatches = getTopRecommendations(jobRole, aiContent, atsResult.totalScore, 5);
    console.log('🏢 Top Company Match:', companyMatches[0]?.company);

    // STEP 6: Merge AI content back into original structure
    const enhanced = {
      personalDetails: {
        ...personalDetails,
        summary: aiContent.summary || personalDetails?.summary,
      },
      education: education?.map((edu) => ({
        ...edu,
      })),
      experience: experience?.map((exp, i) => {
        const aiExp = aiContent.experience?.[i];
        return {
          ...exp,
          description: aiExp?.bullets?.join('\n• ') || exp.description,
        };
      }),
      projects: projects?.map((proj, i) => {
        const aiProj = aiContent.projects?.[i];
        return {
          ...proj,
          description: aiProj?.bullets?.join('\n• ') || proj.description,
          technologies: aiProj?.technologies || proj.technologies,
        };
      }),
      skills: {
        technical: Array.isArray(aiContent.skills?.technical) ? aiContent.skills.technical.join(', ') : (aiContent.skills?.technical || skills?.technical || ''),
        soft: Array.isArray(aiContent.skills?.soft) ? aiContent.skills.soft.join(', ') : (aiContent.skills?.soft || skills?.soft || ''),
        tools: Array.isArray(aiContent.skills?.tools) ? aiContent.skills.tools.join(', ') : (aiContent.skills?.tools || skills?.tools || ''),
        languages: skills?.languages || '',
      },
      extras,
    };

    return res.status(200).json({
      success: true,
      enhanced,
      ats: {
        score: atsResult.totalScore,
        grade: atsResult.grade,
        breakdown: atsResult.breakdown,
        details: atsResult.details
      },
      skillGaps: {
        missing: skillGaps.missingSkills,
        present: skillGaps.presentSkills,
        coverage: skillGaps.coveragePercent
      },
      suggestions,
      companyMatches,
      message: `✨ Resume enhanced! ATS Score: ${atsResult.totalScore}/100 (${atsResult.grade})`
    });

  } catch (error) {
    console.error('❌ Resume generation error:', error);
    
    if (error.message?.includes('401')) {
      return res.status(401).json({ error: 'Invalid Groq API key. Please check your .env.local file.' });
    }
    if (error.message?.includes('429')) {
      return res.status(429).json({ error: 'API rate limit reached. Please wait a moment and try again.' });
    }

    return res.status(500).json({
      error: 'Failed to generate enhanced resume',
      details: error.message,
    });
  }
}