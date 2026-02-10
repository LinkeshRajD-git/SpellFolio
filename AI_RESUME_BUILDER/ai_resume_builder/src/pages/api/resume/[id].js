/**
 * Single Resume API
 * Get, Update, Delete resume by ID from Firestore
 */

import { getResume, deleteResume, updateResume } from '@/lib/services/firestoreService';

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'GET') {
    return handleGet(req, res, id);
  } else if (req.method === 'DELETE') {
    return handleDelete(req, res, id);
  } else if (req.method === 'PUT') {
    return handleUpdate(req, res, id);
  }

  return res.status(405).json({ error: 'Method not allowed' });
}

// GET - Fetch resume by ID
async function handleGet(req, res, id) {
  try {
    const { firebaseUid } = req.query;

    if (!firebaseUid) {
      return res.status(400).json({ error: 'User authentication required' });
    }

    const resume = await getResume(id, firebaseUid);

    res.status(200).json({
      success: true,
      resume
    });

  } catch (error) {
    console.error('❌ Get resume error:', error);
    if (error.message === 'Resume not found') {
      return res.status(404).json({ error: 'Resume not found' });
    }
    res.status(500).json({
      error: 'Failed to fetch resume',
      details: error.message
    });
  }
}

// DELETE - Remove resume by ID
async function handleDelete(req, res, id) {
  try {
    const { firebaseUid } = req.query;

    if (!firebaseUid) {
      return res.status(400).json({ error: 'User authentication required' });
    }

    await deleteResume(id, firebaseUid);

    res.status(200).json({
      success: true,
      message: 'Resume deleted successfully'
    });

  } catch (error) {
    console.error('❌ Delete resume error:', error);
    if (error.message === 'Resume not found') {
      return res.status(404).json({ error: 'Resume not found or already deleted' });
    }
    res.status(500).json({
      error: 'Failed to delete resume',
      details: error.message
    });
  }
}

// PUT - Update resume
async function handleUpdate(req, res, id) {
  try {
    const { firebaseUid } = req.query;
    const updateData = req.body;

    if (!firebaseUid) {
      return res.status(400).json({ error: 'User authentication required' });
    }

    const result = await updateResume(id, firebaseUid, updateData);

    res.status(200).json({
      success: true,
      message: 'Resume updated successfully',
      resume: result
    });

  } catch (error) {
    console.error('❌ Update resume error:', error);
    if (error.message === 'Resume not found') {
      return res.status(404).json({ error: 'Resume not found' });
    }
    res.status(500).json({
      error: 'Failed to update resume',
      details: error.message
    });
  }
}
