import { Link, Outlet } from "react-router-dom";
import logo from "../assets/where-is-cato-logo.svg";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-cato-bg text-cato-cream">
      <header className="sticky top-0 z-20 bg-cato-bg/90 backdrop-blur-md border-b border-cato-cream/10">
        <div className="max-w-5xl mx-auto px-4 sm-px-6 h-16 flex justify-between items-center">
          <Link
            to="/"
            className="flex items-center gap-3 hover:opacity-80 transition-opacity duration-200"
          >
            <img
              src={logo}
              alt="cato-logo"
              className="h-10 w-auto rounded-xl object-cover shadow-sm"
            />
            <span className="text-xl font-extrabold tracking-tight text-cato-cream">
              Where is Cato
            </span>
          </Link>
          <nav>
            <ul className="flex items-center  gap-5 text-sm font-medium">
              <li>
                <Link
                  to="/"
                  className="px-4 py-1.5 rounded-full border border-cato-cream/25 bg-cato-card/60 text-sm font-medium text-cato-cream hover:bg-cato-cream hover:text-cato-ink transition-colors duration-200"
                >
                  Home
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col justify-center">
        <Outlet />
      </main>
      <footer className="border-t border-cato-cream/10 bg-cato-card/40 py-6 text-center font-light text-cato-sand/70">
        <div className="max-w-3xl mx-auto px-4 space-y-1">
          <p>
            &copy; {new Date().getFullYear()} Where is Cato. All rights
            reserved.
          </p>
          <p>
            Created by{" "}
            <a
              href="https://github.com/AlexLi1989"
              className="underline text-cato-cream underline-offset-4 decoration-cato-caramel hover:text-cato-sand transition-color duration-200"
            >
              Alex Li
            </a>
            .
          </p>
        </div>
      </footer>
    </div>
  );
}
