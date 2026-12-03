import { Link, useRouteError } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();
  const isNotFound = !error || error?.status === 404;

  return (
    <section className="max-w-md mx-auto my-auto text-center bg-cato-card border border-cato-cream/15 rounded-2xl p-8 shadow-xl space-y-5">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-cato-bg border border-cato-cream/20 text-2xl">
        {isNotFound ? "🐾" : "⚠️"}
      </div>
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-cato-cream">
          {isNotFound ? "404 — Trail Lost" : "Connection Interrupted"}
        </h1>
        <p className="text-sm text-cato-sand/80 leading-relaxed">
          {isNotFound
            ? "Looks like this cat wandered off! The page you're looking for doesn't exist."
            : "We couldn't reach the server. Please check your connection and try again."}
        </p>
      </div>
      <div className="pt-2">
        {isNotFound ? (
          <Link
            to="/"
            className="inline-block w-full sm:w-auto px-6 py-2.5 rounded-xl bg-cato-caramel hover:bg-cato-caramel-hover text-cato-cream text-sm font-semibold shadow-md transition-colors cursor-pointer"
          >
            Back to Home
          </Link>
        ) : (
          <button
            onClick={() => window.location.reload()}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-cato-caramel hover:bg-cato-caramel-hover text-cato-cream text-sm font-semibold shadow-md transition-colors cursor-pointer"
          >
            Try Again
          </button>
        )}
      </div>
    </section>
  );
}
