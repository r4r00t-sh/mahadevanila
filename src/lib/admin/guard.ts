export async function requireAdmin() {
  return {
    user: {
      id: "demo-admin",
      email: "demo@mahadevanila.local",
      name: "Demo Admin",
      role: "ADMIN" as const,
    },
  };
}
