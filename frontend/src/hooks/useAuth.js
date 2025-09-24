import { useMemo } from 'react';
export default function useAuth() {
  // Replace with real auth
  const user = useMemo(() => ({ id: 1, role: 'user' }), []);
  return { user };
}
