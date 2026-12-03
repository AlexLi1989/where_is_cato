import { useLocation, useParams, useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import { useState, useEffect } from "react";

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
        "Load record failed, please try again.";
      setErrors(message);
    } finally {
      return setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!state) {
      fetchRecords();
    }
    return;
  }, [stageId, state]);

  if (isLoading) {
    return (
      <div className="py-20 text-center text-stone-500 animate-pulse">
        Loading stage...
      </div>
    );
  }

  if (errors) {
    return (
      <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
        <p>Failed to load records. Please try again later.</p>
        <button onClick={fetchRecords}>Retry</button>
      </div>
    );
  }
  return (
    <section>
      <h1>High scores for {stageTitle}</h1>
      <ul>
        {records && records.length > 0 ? (
          records.map((record) => {
            return (
              <li key={record.id}>
                <div>
                  <span>{record.playerName}: </span>
                  <span>{record.completionTime}s</span>
                </div>
              </li>
            );
          })
        ) : (
          <li>No records yet. Be the first!</li>
        )}
      </ul>
      <button
        onClick={() => {
          navigate("/");
        }}
      >
        Play another stage?
      </button>
    </section>
  );
}
