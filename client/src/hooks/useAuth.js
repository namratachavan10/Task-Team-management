import { useDispatch, useSelector } from "react-redux";
import { loginSuccess, logout } from "../store/authSlice";

export function useAuth() {
  const dispatch = useDispatch();

  const auth = useSelector((state) => state.auth);

  const login = (data) => {
    dispatch(loginSuccess(data));
  };

  const signOut = () => {
    dispatch(logout());
  };

  return {
    token: auth?.token || null,
    user: auth?.user || null,
    loading: auth?.loading || false,
    error: auth?.error || null,
    login,
    logout: signOut,
  };
}