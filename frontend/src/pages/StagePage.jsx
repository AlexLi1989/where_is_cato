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
    <section>
      <div>
        {/* status bar container */}
        <div>
          {/* correct counter */}
          <div>
            <ul>
              {stage.targets.map((target) => {
                const isFound = foundCats.some((cat) => cat.id === target.id);
                return (
                  <li key={target.id}>
                    <img
                      src={CAT_IMAGES[target.catType]}
                      alt={target.catType}
                      className={` ${isFound ? "opacity-100" : "opacity-50"}`}
                    />
                  </li>
                );
              })}
            </ul>
          </div>
          {/* timer */}
          <div>
            <p className="text-3xl font-bold mb-3">{seconds}s</p>
          </div>
          {/* surrender button */}
          <div>
            {isSurrendered ? (
              <button
                onClick={() => {
                  navigate("/");
                }}
              >
                Play Again
              </button>
            ) : (
              <button
                onClick={() => {
                  setIsSurrendered(true);
                }}
              >
                Surrender
              </button>
            )}
          </div>
        </div>
        {/* main image */}
        <div className="relative inline-block w-full select-none">
          <img
            ref={imgRef}
            src={stage.imageUrl}
            alt={stage.title}
            onLoad={async (e) => {
              try {
                await e.currentTarget.decode();
              } catch {}
              setIsTimerRunning(true);
            }}
            onClick={handleImageClick}
            className="w-full h-auto block cursor-crosshair"
          />

          {visibleTargets.map((target) => (
            <div
              key={target.id}
              style={{
                left: `${target.minX * 100}%`,
                top: `${target.minY * 100}%`,
                width: `${(target.maxX - target.minX) * 100}%`,
                height: `${(target.maxY - target.minY) * 100}%`,
              }}
              className={`absolute rounded-full border-4 pointer-events-none transition-all ${
                isSurrendered && !foundCats.some((c) => c.id === target.id)
                  ? "border-amber-400 bg-amber-400/20"
                  : "border-emerald-400 bg-emerald-400/20"
              }`}
            />
          ))}
        </div>
      </div>
      {isWon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/50 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl border border-stone-200 space-y-4">
            <div className="space-y-1.5">
              <h3 className="text-lg font-bold text-stone-900">
                Congratulations! You have won!
              </h3>
            </div>
            {apiErrors && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
                {apiErrors}
              </div>
            )}
            <div className="flex justify-end gap-3.5 pt-2">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <label className="text-sm text-stone-600 leading-relaxed">
                  Please enter your name:
                </label>
                <input
                  type="text"
                  id="playerName"
                  name="playerName"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-base font-medium text-stone-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition"
                />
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
                  className="px-4 py-2 rounded-lg border border-stone-300 text-sm font-medium text-stone-700 hover:bg-stone-100 disabled:opacity-50 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isModalLoading}
                  className={
                    "px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-50 transition cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white"
                  }
                >
                  {isModalLoading ? "Processing..." : "Confirm"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
