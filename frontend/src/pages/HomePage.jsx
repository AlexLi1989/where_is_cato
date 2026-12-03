import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import logo from "../assets/where-is-cato-logo.svg";

const DIFFICULTIES = [
  {
    value: "Easy",
    label: "Easy",
    subtitle: "Cozy parks & yards",
    badge: "🐾",
  },
  {
    value: "Normal",
    label: "Normal",
    subtitle: "Bustling shops & fairs",
    badge: "🐾🐾",
  },
  {
    value: "Hard",
    label: "Hard",
    subtitle: "Crowded streets & markets",
    badge: "🐾🐾🐾",
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [difficulty, setDifficulty] = useState("Easy");
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    setIsLoading(true);
    try {
      const res = await api.get(`/stages/?difficulty=${difficulty}`);
      const stageId = res.data.stage.id;
      return navigate(`/stage/${stageId}`);
    } catch (error) {
      const message =
        error.response?.data?.errors?.[0]?.msg ||
        error.response?.data?.message ||
        "Load stage failed, please try again.";
      setApiError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="max-w-xl mx-auto w-full bg-cato-card border border-cato-cream/15 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
      {/* hero */}
      <div className="text-center space-y-3">
        <img
          src={logo}
          alt="Where is Cato"
          className="w-20 h-20 mx-auto rounded-2xl shadow-md border border-cato-cream/20"
        />
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-cato-cream">
          Spot the Hidden Cats
        </h1>
        <p className="text-sm sm:text-base text-cato-sand/85 max-w-md mx-auto leading-relaxed">
          Search each illustrated scene to find the{" "}
          <span className="font-semibold text-cato-cream">Black</span>,{" "}
          <span className="font-semibold text-cato-cream">Brown</span>, and{" "}
          <span className="font-semibold text-cato-cream">White</span> cats as
          fast as you can!
        </p>
      </div>
      {/* difficulty form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {apiError && (
          <div className="p-3 rounded-lg bg-red-950/60 border border-red-200 text-red-400/40 text-center">
            {apiError}
          </div>
        )}

        <div className="space-y-3">
          <label className="block text-xs font-semibold uppercase tracking-wider text-cato-sand/70">
            Choose Your Challenge
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {DIFFICULTIES.map((item) => {
              const isSelected = difficulty === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setDifficulty(item.value)}
                  className={`p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between gap-2 ${
                    isSelected
                      ? "bg-cato-cream text-cato-ink border-cato-cream shadow-lg scale-[1.02]"
                      : "bg-cato-bg/70 text-cato-cream border-cato-cream/15 hover:border-cato-cream/40 hover:bg-cato-bg"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-base">{item.label}</span>
                    <span className="text-xs">{item.badge}</span>
                  </div>
                  <span
                    className={`text-xs leading-snug ${
                      isSelected ? "text-cato-ink/75" : "text-cato-sand/70"
                    }`}
                  >
                    {item.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          disabled={isLoading}
          type="submit"
          className="w-full py-3.5 px-6 rounded-2xl bg-cato-caramel hover:bg-cato-caramel/80
          text-cato-cream font-bold text-base tracking-wide shadow-lg hover:shadow-xl disabled:opacity-50transition-all duration-200 cursor-pointer"
        >
          {isLoading ? "Preparing Scene..." : "Start Hunting!"}
        </button>
      </form>
    </section>
  );
}
