import { createContext, useContext } from 'react';
interface AuthContextProps {
  accessToken: string;
  refreshToken: string;
  setAccessToken: (type: string) => void;
  setRefreshToken: (type: string) => void;
}

export const AuthContext = createContext({} as AuthContextProps);

export function useAuth() {
  return useContext(AuthContext);
}
