const signOut = async () => {
  await fetch("/api/auth/sign-out", {
    method: "POST",
    credentials: "include",
  });
};

export { signOut };
