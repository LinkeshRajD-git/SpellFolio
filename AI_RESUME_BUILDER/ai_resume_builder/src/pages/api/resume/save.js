/**
 * Save Resume API
 * Saves resume to Firebase Firestore
 */

import { saveResume } from '@/lib/services/firestoreService';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const {
      firebaseUid,
      jobRole,
      rawInput,
      aiGenerated,
      atsScore,
      atsBreakdown,
      skillGaps,
      suggestions,
      companyMatches
    } = req.body;

    if (!firebaseUid) {
      return res.status(400).json({ error: 'User authentication required' });
    }

    if (!jobRole || !rawInput) {
      return res.status(400).json({ error: 'Job role and resume data are required' });
    }

    const result = await saveResume({
      firebaseUid,
      jobRole,
      rawInput,
      aiGenerated,
      atsScore,
      atsBreakdown,
      skillGaps,
      suggestions,
      companyMatches
    });

    res.status(201).json({
      success: true,
      message: 'Resume saved successfully!',
      resume: {
        id: result.id,
        createdAt: result.createdAt
      }
    });

  } catch (error) {
    console.error('❌ Save resume error:', error);
    res.status(500).json({
      error: 'Failed to save resume',
      details: error.message
    });
  }
}
