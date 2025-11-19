"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { User } from "../types";

interface AccountState {
  currentUser: User | null;
}

interface RootState {
  accountReducer: AccountState;
}

export default function AccountNavigation() {
  const { currentUser } = useSelector(
    (state: RootState) => state.accountReducer
  );
  const pathname = usePathname();

  return (
    <div className="wd list-group fs-5 rounded-0">
      <Link
        href="/Account/Signin"
        className={`list-group-item border border-0 ${
          pathname.includes("Signin") ? "active" : "text-danger"
        }`}
      >
        Signin
      </Link>
      <Link
        href="/Account/Signup"
        className={`list-group-item border border-0 ${
          pathname.includes("Signup") ? "active" : "text-danger"
        }`}
      >
        Signup
      </Link>
      <Link
        href="/Account/Profile"
        className={`list-group-item border border-0 ${
          pathname.includes("Profile") ? "active" : "text-danger"
        }`}
      >
        Profile
      </Link>
      {currentUser && currentUser.role === "ADMIN" && (
        <Link
          href="/Account/Users"
          className={`list-group-item border border-0 ${
            pathname.includes("Users") ? "active" : "text-danger"
          }`}
        >
          Users
        </Link>
      )}
    </div>
  );
}
