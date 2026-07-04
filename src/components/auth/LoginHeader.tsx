import React from "react";
import { useAuthStore } from "../../store/authStore";
import logo from "../../assets/idunrx.svg";

export function LoginHeader() {
  const { user } = useAuthStore();
  const permission = user?.is_permission;

  return (
    <div className="flex justify-center items-center gap-8">
      <center>
        <img
          src={logo}
          alt="Idunrx Logo"
          className="h-12 w-auto logo_my"
        />
      </center>
    </div>
  );
}
