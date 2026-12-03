import { useLocation, useParams, useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import { useState, useEffect } from "react";

const RANK_BADGES = ["🥇", "🥈", "🥉"];

export default function HighScorePage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { stageId } = useParams();
  const [records, setRecords] = useState(state?.newRecords || null);
  const [stageTitle, setStageTitle] = useState(state?.stageTitle || null);
  const [errors, setErrors] = useState("");
  const [isLoading, setIsLoading] = useState(state ? false : true);

  const fetchRecords = async () => {
    try {
      setErrors("");
      setIsLoading(true);
      const res = await api.get(`/stages/${stageId}`);
      setRecords(res.data.stage.scores);
      setStageTitle(res.data.stage.title);
    } catch (error) {
      const message =
        error.response?.data?.errors?.[0]?.msg ||
        error.response?.data?.message ||
        "Failed to load leaderboard. Please try again.";
      setErrors(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!state) {
      fetchRecords();
    }
  }, [stageId, state]);

  if (isLoading) {
    return (
      <div className="py-24 text-center space-y-3">
        <div className="text-3xl animate-bounce">🏆</div>
        <p className="text-cato-sand/80 font-medium animate-pulse">
          Loading leaderboard...
        </p>
      </div>
    );
  }

  if (errors) {
    return (
      <div className="max-w-md mx-auto p-6 rounded-2xl bg-cato-card border border-red-400/30 text-center space-y-4 shadow-xl">
        <p className="text-red-200 text-sm">{errors}</p>
        <button
          onClick={fetchRecords}
          className="px-5 py-2.5 rounded-xl bg-cato-caramel hover:bg-cato-caramel/80 text-cato-cream text-sm font-semibold transition-colors cursor-pointer"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <section className="max-w-xl mx-auto w-full bg-cato-card border border-cato-cream/15 rounded-3xl p-6 sm:p-9 shadow-2xl space-y-7">
      {/* Header */}
      <div className="text-center space-y-2 border-b border-cato-cream/10 pb-5">
        <span className="inline-block px-3 py-1 rounded-full bg-cato-bg text-cato-sand text-xs font-bold uppercase tracking-wider border border-cato-cream/15">
          Top 10 Spotters
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold capitalize text-cato-cream">
          {stageTitle ? stageTitle.replace("-", " ") : "Stage"} Leaderboard
        </h1>
      </div>

      {/* Leaderboard List */}
      {records && records.length > 0 ? (
        <ul className="space-y-2.5">
          {records.map((record, index) => {
            const isTopThree = index < 3;
            return (
              <li
                key={record.id}
                className={`flex items-center justify-between px-4 py-3 rounded-2xl border transition-colors ${
                  index === 0
                    ? "bg-cato-cream text-cato-ink border-cato-cream shadow-md"
                    : isTopThree
                      ? "bg-cato-bg/90 text-cato-cream border-cato-caramel/50"
                      : "bg-cato-bg/50 text-cato-cream/90 border-cato-cream/10"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`w-7 text-center font-extrabold text-sm ${
                      index === 0 ? "text-cato-caramel" : "text-cato-sand/75"
                    }`}
                  >
                    {isTopThree ? RANK_BADGES[index] : `#${index + 1}`}
                  </span>
                  <span className="font-bold truncate text-sm sm:text-base">
                    {record.playerName}
                  </span>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {record.createdAt && (
                    <span
                      className={`hidden sm:inline text-xs ${
                        index === 0 ? "text-cato-ink/60" : "text-cato-sand/50"
                      }`}
                    >
                      {new Date(record.createdAt).toLocaleDateString()}
                    </span>
                  )}
                  <span
                    className={`px-3 py-1 rounded-xl font-extrabold text-sm tabular-nums ${
                      index === 0
                        ? "bg-cato-caramel text-cato-cream"
                        : "bg-cato-card text-cato-sand border border-cato-cream/15"
                    }`}
                  >
                    {record.completionTime}s
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="py-10 text-center space-y-2 bg-cato-bg/40 rounded-2xl border border-cato-cream/10">
          <p className="text-cato-cream font-semibold">No records yet!</p>
          <p className="text-xs text-cato-sand/70">
            Be the first detective to claim the #1 spot on this stage.
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
        <button
          onClick={() => navigate(`/stage/${stageId}`)}
          className="w-full sm:w-auto flex-1 py-3 px-5 rounded-2xl border border-cato-cream/25 bg-cato-bg/60 hover:bg-cato-bg text-cato-cream text-sm font-bold transition-colors cursor-pointer"
        >
          Replay Stage
        </button>
        <button
          onClick={() => navigate("/")}
          className="w-full sm:w-auto flex-1 py-3 px-5 rounded-2xl bg-cato-caramel hover:bg-caramel/80 text-cato-cream text-sm font-bold shadow-lg transition-colors cursor-pointer"
        >
          Play Another Stage
        </button>
      </div>
    </section>
  );
}
