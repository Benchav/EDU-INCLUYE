import React, { useCallback, useMemo, useState } from 'react';
import { AuthContext } from './auth-context';
import {
  ensureSeedUser,
  getSession,
  registerAccount,
  signIn,
  signOut,
  updateAccount,
} from '../lib/storage';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    ensureSeedUser();
    return getSession();
  });

  const login = useCallback((email, password) => {
    const session = signIn(email, password);
    setUser(session);
    return session;
  }, []);

  const register = useCallback((data) => {
    const session = registerAccount(data);
    setUser(session);
    return session;
  }, []);

  const logout = useCallback(() => {
    signOut();
    setUser(null);
  }, []);

  const saveAccount = useCallback((data) => {
    const session = updateAccount(data);
    setUser(session);
    return session;
  }, []);

  const value = useMemo(
    () => ({ user, login, register, logout, saveAccount }),
    [user, login, register, logout, saveAccount],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
