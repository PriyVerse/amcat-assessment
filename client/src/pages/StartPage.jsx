import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../components/Logo.jsx";
import { api } from "../services/api.js";

export default function StartPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleStart = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.startAttempt();
      if (res && res.attemptId) {
        sessionStorage.setItem("attemptId", res.attemptId);
        navigate("/assessment");
      }
    } catch (err) {
      console.error("Failed to start test:", err);
      setError(
        "Could not start assessment session. Please ensure backend is running.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-page">
      <header className="flex h-[110px] items-center border-b border-hairline bg-white px-6">
        <Logo size={110} />
      </header>
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-10">
        <div className="rounded-xl bg-white px-10 py-9 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
          <h1 className="mb-4 text-2xl font-bold text-ink">
            Assessment Instructions
          </h1>
          <ul className="mb-8 list-disc space-y-2.5 pl-5 text-[15px] leading-7 text-ink">
            <li>
              A timer is shown in the header for each section of the assessment.
            </li>
            <li>
              Select an option by clicking the option card. Selected options
              highlight in light blue.
            </li>
            <li>
              Reading items display the passage on the left and question palette
              on the right.
            </li>
            <li>
              Coding items provide a problem statement pane and an interactive
              Python editor.
            </li>
            <li>
              You can navigate between questions using Next/Previous or directly
              using the Question Palette.
            </li>
            <li>
              Your answers and progress are automatically saved to MongoDB.
            </li>
          </ul>

          {error ? (
            <div className="mb-4 rounded bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          ) : null}

          <button
            type="button"
            onClick={handleStart}
            disabled={loading}
            className="rounded-md bg-login-btn px-6 py-2.5 text-sm font-bold tracking-wide text-white uppercase hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Starting Test..." : "Start Assessment"}
          </button>
        </div>
      </main>
    </div>
  );
}
