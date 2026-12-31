import "./Main.css";

function Main() {
  return (
    <main className="main">
      <div className="main-text">
        <h1 className="main-text-title">
          Welcome to
          <br />
          Casa em Dia
        </h1>

        <p className="main-text-subtitle">
          <span>Sometimes chores feel bigger in our heads. </span>
          <span>
            Stop overthinking, get it done, and see how long it really takes!
          </span>
        </p>
      </div>

      <div className="main-illustration">
        <div className="illustration-top">
          <svg viewBox="0 0 280 200" className="house">
            {/* Roof */}
            <polygon
              points="65,80 140,30 215,80"
              fill="#F77F70"
              stroke="#222"
              strokeWidth="2"
            />

            {/* House body */}
            <rect
              x="80"
              y="80"
              width="120"
              height="80"
              fill="#FFD45C"
              stroke="#222"
              strokeWidth="2"
            />

            {/* Door */}
            <path
              d="M115 160 V138 A12 12 0 0 1 139 138 V160 Z"
              fill="#FFF8E8"
              stroke="#222"
              strokeWidth="2"
            />

            {/* Round window */}
            <circle
              cx="140"
              cy="68"
              r="6"
              fill="#FFF8E8"
              stroke="#222"
              strokeWidth="2"
            />

            {/* Left star */}
            <polygon
              points="40,25 44,36 55,40 44,44 40,55 36,44 25,40 36,36"
              fill="#FFF8E8"
              stroke="#222"
              strokeWidth="1"
            />

            {/* Right star */}
            <polygon
              points="245,85 249,97 261,101 249,105 245,117 241,105 229,101 241,97"
              fill="#FFC629"
              stroke="#222"
              strokeWidth="1"
            />

            {/* Decorative dots */}
            <circle cx="20" cy="115" r="2" fill="#222" />
            <circle cx="260" cy="30" r="2" fill="#222" />
          </svg>
        </div>

        <div className="illustration-bottom">
          <div className="illustration-pink">
            <svg viewBox="0 0 200 150" className="star">
              <polygon
                points="100,15 120,65 175,70 133,105 145,145 100,120 55,145 67,105 25,70 80,65"
                fill="#FFD45C"
                stroke="#222"
                strokeWidth="2"
              />
            </svg>
          </div>
          <div className="illustration-green">
            <svg viewBox="0 0 200 150" className="rainbow">
              {/* Contorno externo */}
              <path
                d="M 25 130 A 75 75 0 0 1 175 130"
                fill="none"
                stroke="#222"
                strokeWidth="22"
              />
              <path
                d="M 25 130 A 75 75 0 0 1 175 130"
                fill="none"
                stroke="#F47C65"
                strokeWidth="18"
              />

              {/* Contorno intermediário */}
              <path
                d="M 43 130 A 57 57 0 0 1 157 130"
                fill="none"
                stroke="#222"
                strokeWidth="22"
              />
              <path
                d="M 43 130 A 57 57 0 0 1 157 130"
                fill="none"
                stroke="#FFD45C"
                strokeWidth="18"
              />

              {/* Contorno interno */}
              <path
                d="M 61 130 A 39 39 0 0 1 139 130"
                fill="none"
                stroke="#222"
                strokeWidth="22"
              />
              <path
                d="M 61 130 A 39 39 0 0 1 139 130"
                fill="none"
                stroke="#FFF8E8"
                strokeWidth="18"
              />
            </svg>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Main;
