import { useState } from "react";
import { FaFacebook, FaTwitter, FaLinkedin, FaGoogle, FaGithub } from "react-icons/fa";
import "./login.css";

const providers = [
  { name: "Facebook", icon: <FaFacebook /> },
  { name: "Twitter", icon: <FaTwitter /> },
  { name: "LinkedIn", icon: <FaLinkedin /> },
  { name: "Google", icon: <FaGoogle /> },
  { name: "GitHub", icon: <FaGithub /> },
];

const SSOButtons = () => (
  <div className="sso">
    {providers.map(({ name, icon }) => (
      <a key={name} href="#" aria-label={`Continue with ${name}`}>
        {icon}
      </a>
    ))}
  </div>
);

const Hero = ({ type, active, title, text, buttonText, onClick }) => (
  <div className={`hero ${type} ${active ? "active" : ""}`} aria-hidden={!active}>
    <h2>{title}</h2>
    <p>{text}</p>
    <button type="button" onClick={onClick} tabIndex={active ? 0 : -1}>
      {buttonText}
    </button>
  </div>
);

const AuthForm = ({ type, active, title, children }) => (
  <div className={`form ${type} ${active ? "active" : ""}`} aria-hidden={!active}>
    <h2>{title}</h2>
    <SSOButtons />
    <p>Or use your email address</p>
    <form onSubmit={(e) => e.preventDefault()}>{children}</form>
  </div>
);

export const Login3 = () => {
  const [view, setView] = useState("signup");

  const isSignup = view === "signup";
  const toggleView = () => setView(isSignup ? "signin" : "signup");

  return (
    <section className="page login-3-page login-3">
      <div className="card">
        <div className="card-bg" style={{ translate: isSignup ? 0 : "100%" }} />

        <Hero
          type="signup"
          active={isSignup}
          title="Welcome Back!"
          text="Sign in to track your most recent investment gains."
          buttonText="SIGN IN"
          onClick={toggleView}
        />

        <AuthForm type="signup" active={isSignup} title="Create Account">
          <input type="text" placeholder="Username" aria-label="Username" autoComplete="username" />
          <input type="email" placeholder="Email" aria-label="Email" autoComplete="email" />
          <input type="password" placeholder="Password" aria-label="Password" autoComplete="new-password" />
          <button type="submit">SIGN UP</button>
        </AuthForm>

        <Hero
          type="signin"
          active={!isSignup}
          title="Hey There!"
          text="Start your journey here and begin earning right away."
          buttonText="SIGN UP"
          onClick={toggleView}
        />

        <AuthForm type="signin" active={!isSignup} title="Sign In">
          <input type="text" placeholder="Email / Username" aria-label="Email or username" autoComplete="username" />
          <input type="password" placeholder="Password" aria-label="Password" autoComplete="current-password" />
          <a href="#">Forgot password?</a>
          <button type="submit">SIGN IN</button>
        </AuthForm>
      </div>
    </section>
  );
};
