import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios.js";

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
    <section className="space-y-8">
      <div className="border-b border-stone-200 pb-4">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900">
          Welcome to Where is Cato
        </h1>
        <p className="mt-1 text-sm text-stone-500">
          Pick a difficulty and start your fun cat finding adventure.
        </p>
      </div>
      <form onSubmit={handleSubmit}>
        {apiError && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
            {apiError}
          </div>
        )}
        <div className="">
          <label className="">Difficulty: </label>
          <select
            value={difficulty}
            name="difficulty"
            className=""
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="Easy">Easy</option>
            <option value="Normal">Normal</option>
            <option value="Hard">Hard</option>
          </select>
          <button disabled={isLoading} type="submit">
            {isLoading ? "Loading..." : "Let's go!"}
          </button>
        </div>
      </form>
    </section>
  );
}
