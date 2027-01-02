import "./Login.css";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  };

  function handleSubmit(e) {
    e.preventDefault();

    onLogin(email, password);
  }

  return (
    <>
      <div className="login__container">
        <div className="login__background">
          <div className="login__panel login__panel--yellow">
            <svg viewBox="0 0 200 200" className="login__washing-machine">
              {/* Washing machine body */}
              <rect
                x="20"
                y="25"
                width="160"
                height="150"
                rx="5"
                fill="#FFFDF7"
                stroke="#222"
                strokeWidth="2.5"
              />
              {/* Control panel divider */}
              <line
                x1="20"
                y1="60"
                x2="180"
                y2="60"
                stroke="#222"
                strokeWidth="2"
              />

              {/* Digital display */}
              <rect
                x="32"
                y="36"
                width="40"
                height="13"
                rx="2"
                fill="#6986F4"
                stroke="#222"
                strokeWidth="2"
              />

              {/* Small button */}
              <circle
                cx="135"
                cy="42"
                r="6"
                fill="#FFA2AC"
                stroke="#222"
                strokeWidth="2"
              />

              {/* Large button */}
              <circle
                cx="158"
                cy="42"
                r="8"
                fill="#FFFDF7"
                stroke="#222"
                strokeWidth="2"
              />
              {/* Washing machine door frame */}
              <circle
                cx="100"
                cy="117"
                r="47"
                fill="#FFFDF7"
                stroke="#222"
                strokeWidth="2.5"
              />

              {/* Door glass */}
              <circle
                cx="100"
                cy="117"
                r="39"
                fill="#6986F4"
                stroke="#222"
                strokeWidth="2"
              />

              {/* Water wave */}
              <path
                d="M61 117 Q80 100 100 117 T139 117 A39 39 0 0 1 61 117 Z"
                fill="#39CAA5"
                stroke="#222"
                strokeWidth="2"
              />
            </svg>
          </div>
          <div className="login__panel login__panel--blue">
            <svg viewBox="0 0 240 200" className="login__vacuum">
              {/* Hose and tube outline */}
              <path
                d="M119 130 C142 88 43 91 65 43 C84 5 125 19 149 61 L201 157"
                fill="none"
                stroke="#222"
                strokeWidth="13"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Hose and tube inner color */}
              <path
                d="M119 130 C142 88 43 91 65 43 C84 5 125 19 149 61 L201 157"
                fill="none"
                stroke="#FFFDF7"
                strokeWidth="9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Hose and tube divider */}
              <line
                x1="144"
                y1="64"
                x2="154"
                y2="58"
                stroke="#222"
                strokeWidth="2"
              />

              {/* Vacuum floor nozzle */}
              <rect
                x="177"
                y="153"
                width="48"
                height="15"
                rx="3"
                fill="#FFD45C"
                stroke="#222"
                strokeWidth="2.5"
                transform="rotate(-18 201 160)"
              />
              {/* Vacuum cleaner body */}
              <rect
                x="25"
                y="111"
                width="110"
                height="49"
                rx="23"
                fill="#FFD45C"
                stroke="#222"
                strokeWidth="2.5"
              />
              {/* Handle */}
              <rect
                x="65"
                y="103"
                width="40"
                height="16"
                rx="7"
                fill="#FFFDF7"
                stroke="#222"
                strokeWidth="2"
              />

              {/* Large wheel */}
              <circle
                cx="51"
                cy="151"
                r="17"
                fill="#FFA2AC"
                stroke="#222"
                strokeWidth="2.5"
              />

              {/* Wheel center */}
              <circle
                cx="51"
                cy="151"
                r="7"
                fill="#FFFDF7"
                stroke="#222"
                strokeWidth="2"
              />

              {/* Small wheel */}
              <circle
                cx="116"
                cy="158"
                r="8"
                fill="#FFFDF7"
                stroke="#222"
                strokeWidth="2"
              />
            </svg>
          </div>
          <div className="login__panel login__panel--pink">
            <svg viewBox="0 0 200 200" className="login__shopping-bag">
              {/* Bag opening */}
              <polygon
                points="49,100 66,89 161,89 144,100"
                fill="#DDD5C2"
                stroke="#222"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Back handle outline */}
              <path
                d="M85 94 V68 A22 22 0 0 1 129 68 V94"
                fill="none"
                stroke="#222"
                strokeWidth="8"
              />

              {/* Back handle inner color */}
              <path
                d="M85 94 V68 A22 22 0 0 1 129 68 V94"
                fill="none"
                stroke="#FFFDF7"
                strokeWidth="4"
              />
              {/* Green vegetables */}
              <path
                d="M77 113 C61 100 44 80 52 73 C61 65 72 83 79 96 C63 67 65 54 74 56 C88 58 94 87 94 113 Z"
                fill="#39CAA5"
                stroke="#222"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Baguette */}
              <path
                d="M105 120 L127 43 Q133 25 145 30 Q158 35 152 50 L132 120 Z"
                fill="#FFD45C"
                stroke="#222"
                strokeWidth="2"
                strokeLinejoin="round"
              />

              {/* Baguette cuts */}
              <path
                d="M125 53 L137 60 M120 72 L132 79 M115 91 L127 98"
                fill="none"
                stroke="#222"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Bag side */}
              <polygon
                points="144,100 161,89 155,162 137,174"
                fill="#EEE8D8"
                stroke="#222"
                strokeWidth="2"
                strokeLinejoin="round"
              />

              {/* Bag front */}
              <polygon
                points="49,100 144,100 137,174 56,174"
                fill="#FFFDF7"
                stroke="#222"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Front handle outline */}
              <path
                d="M76 114 V91 A19 19 0 0 1 114 91 V114"
                fill="none"
                stroke="#222"
                strokeWidth="8"
                strokeLinecap="round"
              />

              {/* Front handle inner color */}
              <path
                d="M76 114 V91 A19 19 0 0 1 114 91 V114"
                fill="none"
                stroke="#FFFDF7"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="login__panel login__panel--green">
            <svg viewBox="0 0 200 200" className="login__hammer">
              {/* Hammer */}
              <g
                transform="rotate(25 95 100)"
                stroke="#222"
                strokeWidth="2.5"
                strokeLinejoin="round"
              >
                {/* Hammer handle */}
                <rect
                  x="83"
                  y="62"
                  width="23"
                  height="118"
                  rx="11.5"
                  fill="#FFFDF7"
                />

                {/* Hammer head */}
                <path
                  d="M56 30 Q67 36 81 29 C119 12 153 32 157 67
      Q158 74 153 70 C133 51 111 44 110 66
      Q110 73 103 73 H84 Q77 73 77 65
      Q77 59 56 59 Z"
                  fill="#6986F4"
                />

                {/* Hammer striking face */}
                <rect
                  x="39"
                  y="23"
                  width="23"
                  height="45"
                  rx="7"
                  fill="#6986F4"
                />
              </g>

              {/* Yellow nail */}
              <g
                transform="rotate(-6 132 131)"
                fill="#FFD45C"
                stroke="#222"
                strokeWidth="2.5"
                strokeLinejoin="round"
              >
                {/* Nail body */}
                <path d="M126 109 H138 L136 151 L132 160 L128 151 Z" />

                {/* Nail head */}
                <rect x="119" y="102" width="26" height="10" rx="5" />
              </g>

              {/* Pink nail */}
              <g
                transform="rotate(20 162 151)"
                fill="#FFA2AC"
                stroke="#222"
                strokeWidth="2.5"
                strokeLinejoin="round"
              >
                {/* Nail body */}
                <path d="M156 129 H168 L166 171 L162 180 L158 171 Z" />

                {/* Nail head */}
                <rect x="149" y="122" width="26" height="10" rx="5" />
              </g>
            </svg>
          </div>
        </div>
        <div className="login__form-container">
          <Link
            to="/"
            className="login__close"
            aria-label="Voltar à página inicial"
          >
            ×
          </Link>
          <h1 className="login__form__title">Casa em dia</h1>
          <h2 className="login__form__subtitle">Login</h2>
          <form
            className="login__form"
            name="login-form"
            id="login-form"
            noValidate
            onSubmit={handleSubmit}
          >
            <label className="login__field">
              <input
                className="login__input login__input__username"
                id="username"
                name="username"
                placeholder="Email"
                required
                type="text"
                value={email}
                onChange={handleEmailChange}
              />
              <span className="login_error" id="login-error"></span>
            </label>
            <label className="login__field">
              <input
                className="login__input login__input__password"
                id="pasword"
                name="password"
                placeholder="Senha"
                required
                type="password"
                value={password}
                onChange={handlePasswordChange}
              />
              <span className="password__error" id="password-error"></span>
            </label>
            <button className="button login__button" type="submit">
              Welcome back
            </button>
          </form>
          <p className="register__redirection">
            Not a member? Sign up{" "}
            <Link className="register__link" to="/register">
              {" "}
              here!
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
