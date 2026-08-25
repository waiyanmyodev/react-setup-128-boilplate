import { useEffect, type ReactNode } from "react";
import { Provider } from "react-redux";

import { AUTH_TOKEN_STORAGE_KEY } from "~/lib/constants";
import { store, useAppDispatch } from "~/store";
import { restoreSession } from "~/features/auth/store/authSlice";

function SessionRehydrator() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const token = window.localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
    if (token) {
      dispatch(restoreSession(token));
    }
  }, [dispatch]);

  return null;
}

export interface ReduxProviderProps {
  children: ReactNode;
}

export function ReduxProvider({ children }: ReduxProviderProps) {
  return (
    <Provider store={store}>
      <SessionRehydrator />
      {children}
    </Provider>
  );
}
