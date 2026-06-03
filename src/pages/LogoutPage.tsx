import { useEffect } from "react";
import { Redirect } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function LogoutPage() {
  const { logout } = useAuth();

  useEffect(() => {
    logout();
  }, [logout]);

  return <Redirect to="/" />;
}
