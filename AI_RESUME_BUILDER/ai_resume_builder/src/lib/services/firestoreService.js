/**
 * Firestore Resume Service (Admin SDK)
 * Handles all resume CRUD operations using Firebase Admin SDK
 * This runs server-side in Next.js API routes — bypasses security rules.
 */

import { adminDb, FieldValue } from '@/lib/firebaseAdmin';

const RESUMES_COLLECTION = 'resumes';
const USERS_COLLECTION = 'users';

/**
 * Ensure user exists in Firestore
 */
export async function ensureUser(firebaseUid, email, name) {
  const userRef = adminDb.collection(USERS_COLLECTION).doc(firebaseUid);
  const userSnap = await userRef.get();

  if (!userSnap.exists) {
    await userRef.set({
      email: email || '',
      name: name || '',
      createdAt: FieldValue.serverTimestamp(),
    });
  }
  return firebaseUid;
}

/**
 * Save a new resume to Firestore
 */
export async function saveResume({
  firebaseUid,
  jobRole,
  rawInput,
  aiGenerated,
  atsScore,
  atsBreakdown,
  skillGaps,
  suggestions,
  companyMatches,
}) {
  // Ensure user exists
  await ensureUser(
    firebaseUid,
    rawInput?.personalDetails?.email || '',
    rawInput?.personalDetails?.fullName || ''
  );

  const resumeData = {
    firebaseUid,
    jobRole,
    rawInput,
    aiGenerated,
    atsScore: atsScore || 0,
    atsBreakdown: atsBreakdown || {},
    skillGaps: skillGaps || [],
    suggestions: suggestions || [],
    companyMatches: companyMatches || [],
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  };

  const docRef = await adminDb.collection(RESUMES_COLLECTION).add(resumeData);

  return {
    id: docRef.id,
    createdAt: new Date().toISOString(),
  };
}

/**
 * Get all resumes for a user
 */
export async function listResumes(firebaseUid) {
  const snapshot = await adminDb
    .collection(RESUMES_COLLECTION)
    .where('firebaseUid', '==', firebaseUid)
    .orderBy('createdAt', 'desc')
    .get();

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      jobRole: data.jobRole,
      name: data.rawInput?.personalDetails?.fullName || 'Untitled Resume',
      atsScore: data.atsScore,
      createdAt: data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
      updatedAt: data.updatedAt?.toDate?.()?.toISOString() || null,
    };
  });
}

/**
 * Get a single resume by ID
 */
export async function getResume(id, firebaseUid) {
  const docRef = adminDb.collection(RESUMES_COLLECTION).doc(id);
  const docSnap = await docRef.get();

  if (!docSnap.exists) {
    throw new Error('Resume not found');
  }

  const data = docSnap.data();

  // Verify ownership
  if (data.firebaseUid !== firebaseUid) {
    throw new Error('Resume not found');
  }

  return {
    id: docSnap.id,
    jobRole: data.jobRole,
    rawInput: data.rawInput,
    aiGenerated: data.aiGenerated,
    atsScore: data.atsScore,
    atsBreakdown: data.atsBreakdown,
    skillGaps: data.skillGaps,
    suggestions: data.suggestions,
    companyMatches: data.companyMatches,
    createdAt: data.createdAt?.toDate?.()?.toISOString() || null,
    updatedAt: data.updatedAt?.toDate?.()?.toISOString() || null,
  };
}

/**
 * Delete a resume by ID
 */
export async function deleteResume(id, firebaseUid) {
  const docRef = adminDb.collection(RESUMES_COLLECTION).doc(id);
  const docSnap = await docRef.get();

  if (!docSnap.exists) {
    throw new Error('Resume not found');
  }

  const data = docSnap.data();
  if (data.firebaseUid !== firebaseUid) {
    throw new Error('Resume not found or unauthorized');
  }

  await docRef.delete();
  return { id };
}

/**
 * Update a resume by ID
 */
export async function updateResume(id, firebaseUid, updateData) {
  const docRef = adminDb.collection(RESUMES_COLLECTION).doc(id);
  const docSnap = await docRef.get();

  if (!docSnap.exists) {
    throw new Error('Resume not found');
  }

  const data = docSnap.data();
  if (data.firebaseUid !== firebaseUid) {
    throw new Error('Resume not found or unauthorized');
  }

  const updates = {
    updatedAt: FieldValue.serverTimestamp(),
  };

  if (updateData.jobRole) updates.jobRole = updateData.jobRole;
  if (updateData.rawInput) updates.rawInput = updateData.rawInput;
  if (updateData.aiGenerated) updates.aiGenerated = updateData.aiGenerated;
  if (updateData.atsScore !== undefined) updates.atsScore = updateData.atsScore;
  if (updateData.atsBreakdown) updates.atsBreakdown = updateData.atsBreakdown;
  if (updateData.skillGaps) updates.skillGaps = updateData.skillGaps;
  if (updateData.suggestions) updates.suggestions = updateData.suggestions;
  if (updateData.companyMatches) updates.companyMatches = updateData.companyMatches;

  await docRef.update(updates);

  return {
    id,
    updatedAt: new Date().toISOString(),
  };
}
