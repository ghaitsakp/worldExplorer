import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { OperationType, db, handleFirestoreError } from '../firebase';
import { AvatarId, LeaderboardEntry, PlayerProgress } from '../types/game';
import { getLevelInfo } from '../data/achievements';

const VALID_AVATARS: AvatarId[] = ['raka', 'nadia', 'bima', 'sari'];

function clampInt(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, Math.round(n)));
}

export async function syncLeaderboardEntry(
  uid: string,
  progress: PlayerProgress
): Promise<void> {
  const path = `leaderboard/${uid}`;
  const ref = doc(db, 'leaderboard', uid);
  const safeName =
    (progress.playerName || 'Penjelajah Muda').trim().slice(0, 30) || 'Penjelajah Muda';
  const safeAvatar: AvatarId = VALID_AVATARS.includes(progress.avatarId)
    ? progress.avatarId
    : 'raka';
  const xp = clampInt(progress.xp, 0, 1000000);
  const level = clampInt(getLevelInfo(xp).level, 1, 20);
  const stars = clampInt(progress.stars, 0, 1000000);
  const visitedCount = clampInt(progress.visitedCountries.length, 0, 60);

  try {
    await setDoc(ref, {
      ownerId: uid,
      playerName: safeName,
      avatarId: safeAvatar,
      xp,
      level,
      stars,
      visitedCount,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function fetchTopLeaderboard(): Promise<LeaderboardEntry[]> {
  const path = 'leaderboard';
  const q = query(
    collection(db, 'leaderboard'),
    where('xp', '>=', 0),
    orderBy('xp', 'desc'),
    limit(25)
  );
  try {
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Record<string, unknown>;
      return {
        ownerId: String(data.ownerId || d.id),
        playerName:
          typeof data.playerName === 'string' && data.playerName.trim()
            ? data.playerName
            : 'Penjelajah Muda',
        avatarId: VALID_AVATARS.includes(data.avatarId as AvatarId)
          ? (data.avatarId as AvatarId)
          : 'raka',
        xp: Number(data.xp ?? 0),
        level: Number(data.level ?? 1),
        stars: Number(data.stars ?? 0),
        visitedCount: Number(data.visitedCount ?? 0),
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function deleteLeaderboardEntry(uid: string): Promise<void> {
  const path = `leaderboard/${uid}`;
  const ref = doc(db, 'leaderboard', uid);
  try {
    await deleteDoc(ref);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}
