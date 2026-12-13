# Security Specification — WORLD EXPLORER

## 1. Data Invariants
- Every document under `/users/{userId}` and `/leaderboard/{userId}` must have `ownerId == request.auth.uid` and `userId == request.auth.uid`.
- Unauthenticated users or users with unverified emails (`email_verified != true`) cannot read or write any Firestore documents.
- No user can list `/users` or read another user's `/users/{otherUserId}` document.
- `/leaderboard/{userId}` stores strictly non-PII ranking fields (`ownerId`, `playerName`, `avatarId`, `xp`, `level`, `stars`, `visitedCount`, `updatedAt`); verified signed-in users may read/list leaderboard rows that pass field type checks, and only the document owner can create/update/delete their own entry.
- `ownerId` and `createdAt` (on `/users/{userId}`) are immutable once created.
- `createdAt` (on create) and `updatedAt` (on create/update) must equal `request.time`.
- All strings, lists (supporting up to 50–60 countries and 200 chapters), maps, and integers are strictly type-checked and bounded in size.

## 2. Dirty Dozen Payloads (Verified Denied)
1. Unauthenticated read on `/users/u1` or `/leaderboard/u1` -> `PERMISSION_DENIED`
2. Unauthenticated write on `/users/u1` or `/leaderboard/u1` -> `PERMISSION_DENIED`
3. User `u2` reading `/users/u1` -> `PERMISSION_DENIED`
4. User `u1` listing `/users` collection -> `PERMISSION_DENIED`
5. User `u1` creating `/users/u1` or `/leaderboard/u1` with `ownerId: "u2"` (Identity Spoofing) -> `PERMISSION_DENIED`
6. User `u1` writing `/leaderboard/u2` (Cross-user leaderboard tamper) -> `PERMISSION_DENIED`
7. User `u1` creating `/users/u1` or `/leaderboard/u1` with unverified email -> `PERMISSION_DENIED`
8. User `u1` creating `/leaderboard/u1` with PII/extra field `email: "a@b.com"` or `isAdmin: true` (Shadow Field / PII Leak) -> `PERMISSION_DENIED`
9. User `u1` creating document with `playerName` > 30 chars -> `PERMISSION_DENIED`
10. User `u1` updating `/users/u1` attempting to mutate `ownerId` or `createdAt` -> `PERMISSION_DENIED`
11. User `u1` updating `/users/u1` or `/leaderboard/u1` with negative `xp: -50` or `visitedCount: 999` -> `PERMISSION_DENIED`
12. User `u1` updating `/users/u1` or `/leaderboard/u1` with client-forged `updatedAt` instead of `request.time` -> `PERMISSION_DENIED`
