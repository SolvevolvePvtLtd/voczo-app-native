import { createContext, useContext } from 'react';
interface AuthContextProps {
  notify: (message: string) => void;
}

export const VoczoContext = createContext({} as AuthContextProps);

export function useVoczo() {
  return useContext(VoczoContext);
}
