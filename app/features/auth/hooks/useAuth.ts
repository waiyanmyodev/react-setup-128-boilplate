import { useCallback } from "react";

import { AUTH_TOKEN_STORAGE_KEY } from "~/lib/constants";
import { useAppDispatch, useAppSelector } from "~/store";
import { useLoginMutation } from "~/features/auth/api/authApi";
import { logout as logoutAction, setCredentials } from "~/features/auth/store/authSlice";
import type { LoginCredentials } from "~/features/auth/types";

export function useAuth() {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);
  const user = useAppSelector((state) => state.auth.user);
  const [loginMutation, loginState] = useLoginMutation();

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      const result = await loginMutation(credentials).unwrap();
      dispatch(setCredentials(result));
      if (typeof window !== "undefined") {
        window.localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, result.token);
      }
      return result;
    },
    [dispatch, loginMutation],
  );

  const logout = useCallback(() => {
    dispatch(logoutAction());
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
    }
  }, [dispatch]);

  return {
    token,
    user,
    isAuthenticated: Boolean(token),
    login,
    logout,
    isLoggingIn: loginState.isLoading,
    loginError: loginState.error,
  };
}
