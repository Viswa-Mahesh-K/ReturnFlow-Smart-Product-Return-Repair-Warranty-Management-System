import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import AuthContext from './AuthContext';
import api from './api';

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const authVersion = useRef(0);

  const updateUser = useCallback((nextUser) => {
    authVersion.current += 1;
    setUser(nextUser);
  }, []);

  useEffect(() => {
    let active = true;
    const requestVersion = authVersion.current;

    api
      .get('/api/auth/me')
      .then(({ data }) => {
        if (active && authVersion.current === requestVersion) {
          setUser(data);
        }
      })
      .catch(() => {
        if (active && authVersion.current === requestVersion) {
          setUser(null);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(
    () => ({ user, setUser: updateUser, loading }),
    [user, updateUser, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
