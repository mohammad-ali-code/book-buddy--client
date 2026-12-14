type HeaderUser = {
  name: string;
  email: string;
  image?: string | null;
};

type SessionUser = {
  name: string;
  email: string;
  image?: string | null;
};

const toHeaderUser = (
  user: SessionUser | null | undefined,
): HeaderUser | null => {
  if (!user) {
    return null;
  }

  return { name: user.name, email: user.email, image: user.image ?? null };
};

export type { HeaderUser };
export { toHeaderUser };
