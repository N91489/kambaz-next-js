"use client";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { setCurrentUser } from "../reducer";
import * as client from "../client";
import { User } from "../../types";

interface RootState {
  accountReducer: {
    currentUser: User | null;
  };
}

export default function Profile() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { currentUser } = useSelector(
    (state: RootState) => state.accountReducer
  );
  const [profile, setProfile] = useState<User | null>(null);

  useEffect(() => {
    if (!currentUser) {
      router.push("/Account/Signin");
      return;
    }
    setProfile(currentUser);
  }, [currentUser, router]);

  const updateProfile = async () => {
    if (!profile) return;
    const updatedProfile = await client.updateUser(profile);
    dispatch(setCurrentUser(updatedProfile));
  };

  if (!profile) return null;

  return (
    <div id="wd-profile-screen" style={{ maxWidth: "500px" }}>
      <h3>Profile</h3>
      <div className="mb-3">
        <label htmlFor="wd-username" className="form-label">
          Username
        </label>
        <input
          id="wd-username"
          className="form-control mb-2"
          value={profile.username}
          onChange={(e) => setProfile({ ...profile, username: e.target.value })}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="wd-password" className="form-label">
          Password
        </label>
        <input
          id="wd-password"
          className="form-control mb-2"
          type="password"
          value={profile.password}
          onChange={(e) => setProfile({ ...profile, password: e.target.value })}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="wd-firstname" className="form-label">
          First Name
        </label>
        <input
          id="wd-firstname"
          className="form-control mb-2"
          value={profile.firstName}
          onChange={(e) =>
            setProfile({ ...profile, firstName: e.target.value })
          }
        />
      </div>
      <div className="mb-3">
        <label htmlFor="wd-lastname" className="form-label">
          Last Name
        </label>
        <input
          id="wd-lastname"
          className="form-control mb-2"
          value={profile.lastName}
          onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="wd-dob" className="form-label">
          Date of Birth
        </label>
        <input
          id="wd-dob"
          className="form-control mb-2"
          type="date"
          value={profile.dob || ""}
          onChange={(e) => setProfile({ ...profile, dob: e.target.value })}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="wd-email" className="form-label">
          Email
        </label>
        <input
          id="wd-email"
          className="form-control mb-2"
          type="email"
          value={profile.email}
          onChange={(e) => setProfile({ ...profile, email: e.target.value })}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="wd-role" className="form-label">
          Role
        </label>
        <select
          id="wd-role"
          className="form-select mb-2"
          value={profile.role}
          onChange={(e) =>
            setProfile({ ...profile, role: e.target.value as User["role"] })
          }
        >
          <option value="USER">User</option>
          <option value="ADMIN">Admin</option>
          <option value="FACULTY">Faculty</option>
          <option value="STUDENT">Student</option>
        </select>
      </div>
      <button onClick={updateProfile} className="btn btn-primary w-100 mb-2">
        Update
      </button>
      <button
        onClick={() => router.push("/Account/Signin")}
        className="btn btn-danger w-100"
      >
        Sign out
      </button>
    </div>
  );
}
