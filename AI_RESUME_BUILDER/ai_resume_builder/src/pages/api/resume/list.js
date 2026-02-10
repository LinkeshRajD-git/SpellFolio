/**
 * List Resumes API
 * Get all resumes for a user from Firestore
 */

import { listResumes } from '@/lib/services/firestoreService';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { firebaseUid } = req.query;

    if (!firebaseUid) {
      return res.status(400).json({ error: 'User authentication required' });
    }

    const resumes = await listResumes(firebaseUid);

    res.status(200).json({
      success: true,
      resumes,
      count: resumes.length
    });

  } catch (error) {
    console.error('❌ List resumes error:', error);
    res.status(500).json({
      error: 'Failed to fetch resumes',
      details: error.message
    });
  }
}
