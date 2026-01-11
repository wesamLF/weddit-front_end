import React, { createContext, useState, useContext, useMemo } from 'react';

export const LoginContext = createContext(undefined);

export function LoginProvider({ children }) {


  const DEFAULT_LOGIN = {
    username: "",
    isLogin: false,
  };

  const [loginInfo, setLoginInfo] = useState(() => {
    const stored = localStorage.getItem("logininfo");
    return stored ? JSON.parse(stored) : DEFAULT_LOGIN;
  });

  const value = useMemo(() => ({ loginInfo, setLoginInfo }), [loginInfo]);

  return (
    <LoginContext.Provider value={value}>
      {children}
    </LoginContext.Provider>
  );
}

// 3️⃣ Optional: Custom hook for convenience and safety
export function useLogin() {
  const context = useContext(LoginContext);
  if (!context) {
    throw new Error('useLogin must be used within a LoginProvider');
  }
  return context;
}