
import React from "react";
import "../styles/Home.scss";
import { useNavigate } from "react-router";
import { Header } from "../../header/components/Header";

const Home: React.FC = () => {

  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/login")
  };

  const handleRegister = () => {
    navigate("/registration")
  };

  return (
    <div className="home">
      {/* <header className="home__header">
        <div className="home__logo">
          <span className="home__logo-icon">CW</span>
          <span>Centring Works</span>
        </div>

        <nav className="home__nav">
          <button
            className="btn btn--login"
            onClick={handleLogin}
          >
            Login
          </button>

          <button
            className="btn btn--register"
            onClick={handleRegister}
          >
            Register
          </button>
        </nav>
      </header> */}

      <main className="home__content">
        <section className="home__hero">
          <span className="home__tagline">
            Welcome to Centring Works
          </span>

          <h1>
            Manage Your
            <span> Centring Business </span>
            Easily.
          </h1>

          <p>
            A simple platform to manage your centring
            work, workers, organizations and daily
            business activities in one place.
          </p>

          <div className="home__actions">
            <button
              className="btn btn--register btn--large"
              onClick={handleRegister}
            >
              Get Started
            </button>

            <button
              className="btn btn--outline btn--large"
              onClick={handleLogin}
            >
              Login to Account
            </button>
          </div>
        </section>
      </main>

      <footer className="home__footer">
        <p>
          © {new Date().getFullYear()} Centring Works.
          All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export {Home};