"use client";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { setCurrentUser } from "../reducer";
import * as client from "../client";

interface Credentials {
  username: string;
  password: string;
}

export default function Signin() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [credentials, setCredentials] = useState<Credentials>({
    username: "",
    password: "",
  });

  const signin = async () => {
    try {
      console.log("🔍 Attempting signin with:", credentials);
      console.log("🌐 API URL:", process.env.NEXT_PUBLIC_HTTP_SERVER);

      const user = await client.signin(credentials);
      console.log("✅ Signin successful:", user);

      if (!user) return;
      dispatch(setCurrentUser(user));
      router.push("/Dashboard");
    } catch (error) {
      console.error("❌ Signin failed:", error);
      alert("Invalid credentials. Try: iron_man / stark123");
    }
  };

  return (
    <div id="wd-signin-screen" style={{ maxWidth: "400px" }}>
      <h3>Sign in</h3>
      <p style={{ fontSize: "12px", color: "#666" }}>
        Try: iron_man / stark123 (Student) or capt_america / rogers123 (Faculty)
      </p>
      <div style={{ marginBottom: "15px" }}>
        <input
          id="wd-username"
          placeholder="username"
          value={credentials.username}
          onChange={(e) =>
            setCredentials({ ...credentials, username: e.target.value })
          }
          className="wd-username form-control"
          style={{
            width: "100%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
      </div>
      <div style={{ marginBottom: "15px" }}>
        <input
          id="wd-password"
          placeholder="password"
          type="password"
          value={credentials.password}
          onChange={(e) =>
            setCredentials({ ...credentials, password: e.target.value })
          }
          className="wd-password form-control"
          style={{
            width: "100%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
      </div>
      <button
        id="wd-signin-btn"
        onClick={signin}
        style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "red",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          marginBottom: "10px",
        }}
      >
        Sign in
      </button>
      <Link
        href="/Account/Signup"
        id="wd-signup-link"
        style={{ color: "blue", textDecoration: "none" }}
      >
        Sign up
      </Link>
    </div>
  );
}
