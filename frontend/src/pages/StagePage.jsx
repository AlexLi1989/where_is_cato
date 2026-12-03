import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import validator from "validator";
import blackCatImg from "../assets/Black.png";
import brownCatImg from "../assets/Brown.png";
import whiteCatImg from "../assets/White.png";

const CAT_IMAGES = {
  Black: blackCatImg,
  White: whiteCatImg,
  Brown: brownCatImg,
};

export default function StagePage() {
  const navigate = useNavigate();
  const imgRef = useRef(null);
  const [stage, setStage] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { stageId } = useParams();
  const [errors, setErrors] = useState("");
  const [apiErrors, setApiErrors] = useState("");
  const [foundCats, setFoundCats] = useState([]);
  const [seconds, setSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isWon, setIsWon] = useState(false);
  const [isSurrendered, setIsSurrendered] = useState(false);
  const [playerName, setPlayerName] = useState("Anonymous");
  const [isModalLoading, setIsModalLoading] = useState(false);

  const fetchStage = async () => {
    try {
      const res = await api.get(`/stages/${stageId}`);
      setStage(res.data.stage);
    } catch (error) {
      const message =
        error.response?.data?.errors?.[0]?.msg ||
        error.response?.data?.message ||
        "Load stage failed, please try again.";
      setErrors(message);
    } finally {
      setIsLoading(false);
    }
  };

  //handle play name submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiErrors("");

    if (validator.trim(playerName).length > 20) {
      setApiErrors("Player name must be between 1 and 20 characters.");
      return;
    }
    setIsModalLoading(true);
    try {
      const res = await api.post(`/stages/${stageId}/scores`, {
        playerName,
        completionTime: seconds,
        stageId,
      });
      const newRecords = res.data.newRecords;
      return navigate(`/high-score/${stageId}`, {
        state: {
          newRecords,
          stageTitle: stage.title,
        },
      });
    } catch (error) {
      {
        setApiErrors("Error uploading your score.");
      }
    } finally {
      setIsModalLoading(false);
    }
  };
  ``;

  //handle image click
  const handleImageClick = (e) => {
    if (isWon || isSurrendered || !imgRef.current) return;

    const rect = imgRef.current.getBoundingClientRect();

    const clickX = (e.clientX - rect.left) / rect.width;
    const clickY = (e.clientY - rect.top) / rect.height;

    const hitTarget = stage.targets.find(
      (target) =>
        clickX >= target.minX &&
        clickX <= target.maxX &&
        clickY >= target.minY &&
        clickY <= target.maxY,
    );

    if (hitTarget && !foundCats.some((cat) => cat.id === hitTarget.id)) {
      setFoundCats((prev) => [...prev, hitTarget]);
    }
  };

  // effect for loading stage
  useEffect(() => {
    setErrors("");
    setIsLoading(true);
    fetchStage();
  }, [stageId]);

  //effect for timer
  useEffect(() => {
    if (!isTimerRunning || isWon || isSurrendered) {
      return;
    }
    const timerId = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timerId);
  }, [isTimerRunning, isWon, isSurrendered]);

  //effect for game winning situation
  useEffect(() => {
    if (foundCats.length >= 3) {
      setIsWon(true);
    } else return;
  }, [foundCats]);

  if (isLoading) {
    return (
      <div className="py-20 text-center text-stone-500 animate-pulse">
        Loading stage...
      </div>
    );
  }

  if (errors || !stage) {
    return (
      <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
        <p>Failed to load stage. Please try again later.</p>
        <button onClick={fetchStage}>Retry</button>
      </div>
    );
  }

  const visibleTargets = isSurrendered ? stage.targets : foundCats;

  return (
    <section className="w-full space-y-4">
      {/* Status HUD Bar */}
      <div className="bg-cato-card border border-cato-cream/15 rounded-2xl px-4 py-3 sm:px-6 sm:py-4 shadow-lg flex flex-wrap items-center justify-between gap-4">
        {/* Stage Title & Difficulty */}
        <div className="flex items-center gap-2.5">
          <h1 className="text-lg sm:text-xl font-bold capitalize text-cato-cream">
            {stage.title.replace("-", " ")}
          </h1>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cato-bg text-cato-sand border border-cato-cream/20">
            {stage.difficulty}
          </span>
        </div>

        {/* Cat Target Progress */}
        <ul className="flex items-center gap-3 sm:gap-4">
          {stage.targets.map((target) => {
            const isFound = foundCats.some((cat) => cat.id === target.id);
            return (
              <li
                key={target.id}
                className={`relative flex items-center gap-2 px-2.5 py-1.5 rounded-xl border transition-all duration-300 ${
                  isFound
                    ? "bg-emerald-950/50 border-emerald-400/60 shadow-sm"
                    : "bg-cato-bg/60 border-cato-cream/10"
                }`}
              >
                <img
                  src={CAT_IMAGES[target.catType]}
                  alt={`${target.catType} cat`}
                  className={`w-8 h-8 sm:w-9 sm:h-9 object-contain transition-all duration-300 ${
                    isFound ? "opacity-100 scale-105" : "opacity-40 grayscale"
                  }`}
                />
                <span
                  className={`hidden sm:inline text-xs font-semibold ${
                    isFound ? "text-emerald-300" : "text-cato-sand/50"
                  }`}
                >
                  {target.catType}
                </span>
                {isFound && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-emerald-500 text-cato-ink text-xs font-extrabold flex items-center justify-center shadow">
                    ✓
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        {/* Timer & Surrender Action */}
        <div className="flex items-center gap-3 sm:gap-4 ml-auto sm:ml-0">
          <div className="px-3.5 py-1.5 rounded-xl bg-cato-bg border border-cato-cream/15">
            <span className="text-xl sm:text-2xl font-extrabold tabular-nums text-cato-cream">
              {seconds}s
            </span>
          </div>

          {isSurrendered ? (
            <button
              onClick={() => navigate("/")}
              className="px-4 py-2 rounded-xl bg-cato-caramel hover:bg-[#7d4820] text-cato-cream text-xs sm:text-sm font-bold shadow transition-colors cursor-pointer"
            >
              Play Again
            </button>
          ) : (
            <button
              onClick={() => setIsSurrendered(true)}
              className="px-3.5 py-2 rounded-xl border border-cato-cream/25 bg-cato-bg/50 hover:bg-red-950/60 hover:border-red-400/50 hover:text-red-200 text-cato-sand/85 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              Surrender
            </button>
          )}
        </div>
      </div>

      {/* Main Game Canvas */}
      <div className="relative inline-block w-full rounded-2xl overflow-hidden border-2 border-cato-cream/20 shadow-2xl select-none bg-cato-card">
        <img
          ref={imgRef}
          src={stage.imageUrl}
          alt={stage.title}
          onClick={handleImageClick}
          onLoad={async (e) => {
            try {
              await e.currentTarget.decode();
            } catch {
              // Ignore if already decoded
            }
            setIsTimerRunning(true);
          }}
          className="w-full h-auto block cursor-crosshair"
        />

        {visibleTargets.map((target) => {
          const isMissed =
            isSurrendered && !foundCats.some((c) => c.id === target.id);
          return (
            <div
              key={target.id}
              style={{
                left: `${target.minX * 100}%`,
                top: `${target.minY * 100}%`,
                width: `${(target.maxX - target.minX) * 100}%`,
                height: `${(target.maxY - target.minY) * 100}%`,
              }}
              className={`absolute rounded-full border-4 pointer-events-none transition-all duration-300 shadow-lg ${
                isMissed
                  ? "border-amber-400 bg-amber-400/25 animate-pulse"
                  : "border-emerald-400 bg-emerald-400/25"
              }`}
            />
          );
        })}
      </div>

      {/* Victory Modal (Warm Cream Theme) */}
      {isWon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cato-bg/80 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl bg-cato-cream text-cato-ink p-6 sm:p-7 shadow-2xl border-2 border-cato-caramel/30 space-y-5">
            <div className="text-center space-y-1.5">
              <div className="text-3xl">🎉</div>
              <h3 className="text-xl font-extrabold text-cato-ink">
                All Cats Found!
              </h3>
              <p className="text-sm text-cato-ink/75">
                You spotted all three cats in{" "}
                <span className="font-extrabold text-cato-caramel">
                  {seconds}s
                </span>
                !
              </p>
            </div>

            {apiErrors && (
              <div className="p-3 rounded-xl bg-red-100 border border-red-300 text-red-700 text-xs font-medium text-center">
                {apiErrors}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="playerName"
                  className="block text-xs font-bold uppercase tracking-wider text-cato-ink/70"
                >
                  Enter Your Name for the Leaderboard
                </label>
                <input
                  type="text"
                  id="playerName"
                  name="playerName"
                  placeholder="Anonymous"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="w-full rounded-xl border border-cato-ink/20 bg-white px-3.5 py-2.5 text-base font-semibold text-cato-ink focus:border-cato-caramel focus:outline-none focus:ring-2 focus:ring-cato-caramel/25 transition"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    navigate(`/high-score/${stageId}`, {
                      state: {
                        newRecords: stage.scores,
                        stageTitle: stage.title,
                      },
                    });
                  }}
                  disabled={isModalLoading}
                  className="px-4 py-2.5 rounded-xl border border-cato-ink/20 text-sm font-semibold text-cato-ink/75 hover:bg-cato-sand disabled:opacity-50 transition cursor-pointer"
                >
                  Skip
                </button>
                <button
                  type="submit"
                  disabled={isModalLoading}
                  className="px-5 py-2.5 rounded-xl bg-cato-caramel hover:bg-[#7d4820] text-cato-cream text-sm font-bold shadow-md disabled:opacity-50 transition cursor-pointer"
                >
                  {isModalLoading ? "Saving..." : "Submit Score"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
