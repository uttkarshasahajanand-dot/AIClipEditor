/** Fields to select whenever a user is returned to the browser. Never includes the password hash or the Cloudinary public id. */
export const SAFE_USER_FIELDS = "name email createdAt googleId avatarUrl username bio website location preferences";

type UserLike = {
  _id: unknown;
  name: string;
  email: string;
  createdAt?: Date | string;
  googleId?: string | null;
  avatarUrl?: string | null;
  username?: string | null;
  bio?: string | null;
  website?: string | null;
  location?: string | null;
  preferences?: { language?: string | null; notifications?: { productUpdates?: boolean | null; publishing?: boolean | null; tips?: boolean | null } | null } | null;
};

/** The only shape of a user that APIs return. */
export function toSafeUser(u: UserLike) {
  const n = u.preferences?.notifications;
  return {
    id: String(u._id),
    name: u.name,
    email: u.email,
    createdAt: u.createdAt,
    signInMethod: u.googleId ? "Google" : "Email and password",
    avatarUrl: u.avatarUrl ?? null,
    username: u.username ?? null,
    bio: u.bio ?? null,
    website: u.website ?? null,
    location: u.location ?? null,
    preferences: {
      language: u.preferences?.language ?? null,
      notifications: { productUpdates: n?.productUpdates ?? null, publishing: n?.publishing ?? null, tips: n?.tips ?? null },
    },
  };
}
