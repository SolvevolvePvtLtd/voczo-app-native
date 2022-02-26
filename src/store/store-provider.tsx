import React from 'react';
import { VoczoStore } from './voczo-store';
import { Provider } from 'mobx-react';

type StoreContextValue = {
  voczoStore: VoczoStore;
};

const StoreContext = React.createContext<StoreContextValue>(
  {} as StoreContextValue
);

export const StoreProvider = ({ children }: any) => {
  const voczoStore = new VoczoStore();

  return (
    <StoreContext.Provider value={{ voczoStore }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useVoczoStore = () => React.useContext(StoreContext);
