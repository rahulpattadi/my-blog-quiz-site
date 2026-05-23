"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function BlogPage() {
  const [comment, setComment] = useState("");

  async function saveComment() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("Please login first");
      return;
    }

    const { error } = await supabase.from("blog_comments").insert([
      {
        user_id: user.id,
        blog_slug: "react-hooks",
        comment: comment,
      },
    ]);

    if (error) {
      alert(error.message);
    } else {
      alert("Comment saved!");
      setComment("");
    }
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl mb-6">Blog Page</h1>

      <textarea
        className="border p-2 block mb-4 w-96 h-32"
        placeholder="Write comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <button
        className="bg-blue-600 text-white px-4 py-2"
        onClick={saveComment}
      >
        Submit Comment
      </button>
    </div>
  );
}