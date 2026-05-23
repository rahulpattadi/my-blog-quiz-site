"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function Home() {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    async function getUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        setUserName(user.user_metadata.full_name || "User");
      }
    }

    getUser();
  }, []);

  async function logout() {
    await supabase.auth.signOut();
    location.reload();
  }

  return (
    <div className="p-10">
      {userName ? (
        <>
          <h1 className="text-3xl mb-4">Welcome {userName}</h1>
          <button
            className="bg-red-500 text-white px-4 py-2"
            onClick={logout}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <h1 className="text-3xl mb-4">Welcome Guest</h1>
          <a href="/login" className="text-blue-600 block">
            Login
          </a>
          <a href="/signup" className="text-blue-600 block">
            Signup
          </a>
        </>
      )}
    </div>
  );
}