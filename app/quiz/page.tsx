"use client";

import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function QuizPage() {
  async function saveQuizScore() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("Please login first");
      return;
    }

    const { error } = await supabase.from("quiz_results").insert([
      {
        user_id: user.id,
        quiz_name: "Java Quiz",
        score: 8,
      },
    ]);

    if (error) {
      alert(error.message);
    } else {
      alert("Quiz score saved!");
    }
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl mb-6">Quiz Page</h1>

      <button
        className="bg-green-600 text-white px-4 py-2"
        onClick={saveQuizScore}
      >
        Submit Quiz Score
      </button>
    </div>
  );
}