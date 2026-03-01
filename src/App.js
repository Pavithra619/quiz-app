import { useState, useEffect, useRef } from "react";

const questions = [
  { question: "What does CPU stand for?", options: ["Central Processing Unit", "Central Program Unit", "Computer Processing Unit", "Central Processor Utility"], answer: "Central Processing Unit" },
  { question: "Which of the following is not a programming language?", options: ["Python", "Java", "HTML", "C++"], answer: "HTML" },
  { question: "What does RAM stand for?", options: ["Read Access Memory", "Random Access Memory", "Rapid Access Memory", "Read Anywhere Memory"], answer: "Random Access Memory" },
  { question: "Which data structure uses LIFO?", options: ["Queue", "Stack", "Array", "LinkedList"], answer: "Stack" },
  { question: "What is the binary representation of decimal 10?", options: ["1010", "1001", "1100", "0110"], answer: "1010" },
  { question: "Which language is used for web styling?", options: ["Java", "Python", "CSS", "C#"], answer: "CSS" },
  { question: "What does HTTP stand for?", options: ["HyperText Transfer Protocol", "High Transfer Text Protocol", "HyperText Transmission Process", "Hyper Transfer Technology Protocol"], answer: "HyperText Transfer Protocol" },
  { question: "Which of these is an operating system?", options: ["Oracle", "Linux", "Python", "MySQL"], answer: "Linux" },
  { question: "What is the full form of OOP?", options: ["Object Oriented Programming", "Object Origin Processing", "Operational Oriented Program", "Object Output Processing"], answer: "Object Oriented Programming" },
  { question: "Which device is used to connect a computer to the internet?", options: ["RAM", "ROM", "Modem", "CPU"], answer: "Modem" },
  { question: "What does SQL stand for?", options: ["Structured Query Language", "Simple Query Language", "Standard Query Logic", "Structured Question Language"], answer: "Structured Query Language" },
  { question: "Which of the following is a search engine?", options: ["Windows", "Linux", "Google", "Apache"], answer: "Google" },
];

const TIME_PER_QUESTION = 15;

export default function QuizApp() {
  const [page, setPage] = useState("welcome");
  const [name, setName] = useState("");
  const [dept, setDept] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [nameError, setNameError] = useState("");
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
  const [highScores, setHighScores] = useState([]);
  const [isNewHigh, setIsNewHigh] = useState(false);
  const timerRef = useRef(null);
  const scoreRef = useRef(0);

  useEffect(() => { scoreRef.current = score; }, [score]);

  useEffect(() => {
    if (page !== "quiz" || answered) return;
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          setAnswered(true);
          setSelected("__timeout__");
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [current, answered, page]);

  const q = questions[current];

  const handleNext = () => {
    if (!name.trim() || !dept.trim() || !rollNo.trim()) {
      setNameError("Please fill all fields!");
      return;
    }
    setNameError("");
    setPage("instructions");
  };

  const handleStart = () => setPage("quiz");

  const handleSelect = (option) => {
    if (answered) return;
    clearInterval(timerRef.current);
    setSelected(option);
    setAnswered(true);
    if (option === q.answer) setScore((s) => s + 1);
  };

  const handleNextQ = () => {
    if (current + 1 >= questions.length) {
      const finalScore = scoreRef.current;
      const newEntry = { name, dept, rollNo, score: finalScore, total: questions.length, date: new Date().toLocaleDateString() };
      const updated = [...highScores, newEntry].sort((a, b) => b.score - a.score).slice(0, 5);
      setHighScores(updated);
      if (highScores.length === 0 || finalScore > highScores[0].score) setIsNewHigh(true);
      setPage("result");
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
      setTimeLeft(TIME_PER_QUESTION);
    }
  };

  const handleRestart = () => {
    setPage("welcome"); setName(""); setDept(""); setRollNo("");
    setCurrent(0); setSelected(null); setScore(0);
    setAnswered(false); setTimeLeft(TIME_PER_QUESTION); setIsNewHigh(false);
  };

  const getOptionStyle = (option) => {
    const base = {
      width: "100%", textAlign: "left", padding: "14px 18px", borderRadius: "12px",
      border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.05)",
      color: "#e2e8f0", fontSize: "15px", cursor: "pointer", marginBottom: "10px",
      transition: "all 0.2s ease", display: "block",
    };
    if (!answered) return base;
    if (option === q.answer) return { ...base, background: "rgba(34,197,94,0.2)", border: "1px solid #22c55e", color: "#86efac" };
    if (option === selected) return { ...base, background: "rgba(239,68,68,0.2)", border: "1px solid #ef4444", color: "#fca5a5" };
    return base;
  };

  const getMessage = () => {
    const pct = score / questions.length;
    if (pct === 1) return "🏆 Perfect Score! Absolutely brilliant!";
    if (pct >= 0.8) return "🌟 Amazing! You really know your stuff!";
    if (pct >= 0.6) return "👏 Good job! Keep practicing!";
    return "📚 Keep going! Every attempt makes you better!";
  };

  const timerPct = (timeLeft / TIME_PER_QUESTION) * 100;
  const progressPct = (current / questions.length) * 100;

  // ─── WELCOME PAGE ───
  if (page === "welcome") {
    return (
      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #020c1b 0%, #0a1628 40%, #0d2137 100%)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "'Georgia', serif", padding: "20px", position: "relative", overflow: "hidden",
      }}>
        {/* Circuit board glow effects */}
        {[...Array(6)].map((_, i) => (
          <div key={i} style={{
            position: "absolute",
            width: `${80 + i * 40}px`, height: `${80 + i * 40}px`,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(0,150,255,0.08), transparent)`,
            top: `${10 + i * 15}%`, left: `${5 + i * 16}%`,
            pointerEvents: "none",
          }} />
        ))}

        <div style={{
          background: "rgba(5,20,45,0.85)", backdropFilter: "blur(20px)",
          border: "1px solid rgba(0,150,255,0.3)", borderRadius: "24px",
          padding: "36px", maxWidth: "560px", width: "100%",
          boxShadow: "0 0 60px rgba(0,150,255,0.15)", position: "relative",
        }}>
          {/* Welcome banner */}
          <div style={{ textAlign: "center", marginBottom: "16px" }}>
            <p style={{ color: "#60a5fa", fontSize: "13px", fontWeight: "700", letterSpacing: "4px", textTransform: "uppercase", margin: "0 0 8px" }}>
              WELCOME TO THE
            </p>
            <h1 style={{ color: "#38bdf8", fontSize: "30px", fontWeight: "900", margin: "0 0 4px", letterSpacing: "2px", textShadow: "0 0 20px rgba(56,189,248,0.5)" }}>
              COMPUTER SCIENCE
            </h1>
            <h1 style={{ color: "#fbbf24", fontSize: "44px", fontWeight: "900", margin: "0 0 12px", fontStyle: "italic", textShadow: "0 0 30px rgba(251,191,36,0.5)" }}>
              QUIZ
            </h1>
            <div style={{ background: "rgba(56,189,248,0.15)", border: "1px solid rgba(56,189,248,0.3)", borderRadius: "20px", padding: "6px 16px", display: "inline-block", marginBottom: "8px" }}>
              <p style={{ color: "#94a3b8", fontSize: "11px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", margin: 0 }}>
                CHALLENGING QUESTIONS FOR CS STUDENTS!
              </p>
            </div>
          </div>

          {/* Input fields box */}
          <div style={{ background: "rgba(255,255,255,0.92)", borderRadius: "16px", padding: "24px", marginBottom: "20px" }}>
            {[
              { label: "NAME:", placeholder: "Enter your name", value: name, onChange: setName, icon: "" },
              { label: "DEPARTMENT:", placeholder: "Enter your department", value: dept, onChange: setDept, icon: "" },
              { label: "ROLL NO.:", placeholder: "Enter your roll number", value: rollNo, onChange: setRollNo, icon:"" },
            ].map((field, i) => (
              <div key={i} style={{ marginBottom: i < 2 ? "16px" : "0" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                  <span>{field.icon}</span>
                  <label style={{ color: "#1e3a5f", fontSize: "13px", fontWeight: "800", letterSpacing: "1px" }}>{field.label}</label>
                </div>
                <div style={{ borderBottom: "2px solid #2563eb" }}>
                  <input type="text" placeholder={field.placeholder} value={field.value}
                    onChange={(e) => field.onChange(e.target.value)}
                    style={{ width: "100%", border: "none", outline: "none", fontSize: "15px", color: "#1e293b", background: "transparent", padding: "4px 0", boxSizing: "border-box" }} />
                </div>
              </div>
            ))}
            {nameError && <p style={{ color: "#ef4444", fontSize: "13px", marginTop: "10px", marginBottom: 0 }}>{nameError}</p>}
          </div>

          {/* Next button */}
          <button onClick={handleNext} style={{
            width: "100%", padding: "16px", borderRadius: "40px", border: "2px solid rgba(56,189,248,0.5)",
            background: "linear-gradient(135deg, #1d4ed8, #2563eb)",
            color: "#fff", fontSize: "18px", fontWeight: "800",
            cursor: "pointer", letterSpacing: "3px", textTransform: "uppercase",
            boxShadow: "0 0 30px rgba(37,99,235,0.4)",
          }}>
            NEXT →
          </button>
          <p style={{ color: "#475569", fontSize: "11px", textAlign: "center", letterSpacing: "2px", textTransform: "uppercase", marginTop: "10px", marginBottom: 0 }}>
            — CLICK TO PROCEED —
          </p>
        </div>
      </div>
    );
  }

  // ─── INSTRUCTIONS PAGE ───
  if (page === "instructions") {
    return (
      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #020c1b 0%, #0a1628 40%, #0d2137 100%)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "'Georgia', serif", padding: "20px",
      }}>
        <div style={{
          background: "rgba(5,20,45,0.85)", backdropFilter: "blur(20px)",
          border: "1px solid rgba(0,150,255,0.3)", borderRadius: "24px",
          padding: "40px", maxWidth: "560px", width: "100%",
          boxShadow: "0 0 60px rgba(0,150,255,0.15)",
        }}>
          <div style={{ textAlign: "center", marginBottom: "28px" }}>
            <div style={{ fontSize: "48px", marginBottom: "8px" }}></div>
            <h2 style={{ color: "#38bdf8", fontSize: "26px", fontWeight: "800", margin: "0 0 4px", letterSpacing: "2px" }}>INSTRUCTIONS</h2>
            <p style={{ color: "#475569", fontSize: "13px", margin: 0 }}>Read carefully before starting</p>
          </div>

          <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(56,189,248,0.2)", borderRadius: "16px", padding: "24px", marginBottom: "28px" }}>
            {[
              "Total Questions: 12",
              "Each question carries 1 mark",
              "Each question has 15 seconds timer",
              "Click the correct answer before time runs out",
              "No negative marking",
              "High scores are saved for comparison",
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
                <div style={{ minWidth: "28px", height: "28px", borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#38bdf8)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: "12px", fontWeight: "700" }}>
                  {i + 1}
                </div>
                <span style={{ color: "#e2e8f0", fontSize: "14px", lineHeight: "1.5" }}>{item}</span>
              </div>
            ))}
          </div>

          <div style={{ background: "rgba(56,189,248,0.08)", border: "1px solid rgba(56,189,248,0.2)", borderRadius: "12px", padding: "12px 16px", marginBottom: "24px" }}>
            <p style={{ color: "#94a3b8", fontSize: "13px", margin: 0, textAlign: "center" }}>
               <strong style={{ color: "#38bdf8" }}>{name}</strong> &nbsp;|&nbsp;  <strong style={{ color: "#38bdf8" }}>{dept}</strong> &nbsp;|&nbsp;  <strong style={{ color: "#38bdf8" }}>{rollNo}</strong>
            </p>
          </div>

          <button onClick={handleStart} style={{
            width: "100%", padding: "16px", borderRadius: "40px", border: "2px solid rgba(56,189,248,0.5)",
            background: "linear-gradient(135deg, #f59e0b, #d97706)",
            color: "#fff", fontSize: "18px", fontWeight: "800",
            cursor: "pointer", letterSpacing: "3px", textTransform: "uppercase",
            boxShadow: "0 0 30px rgba(245,158,11,0.4)",
          }}>
            START QUIZ 
          </button>
        </div>
      </div>
    );
  }

  // ─── QUIZ PAGE ───
  if (page === "quiz") {
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Georgia', serif", padding: "20px" }}>
        <div style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "24px", padding: "40px", maxWidth: "620px", width: "100%", boxShadow: "0 25px 50px rgba(0,0,0,0.4)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <span style={{ color: "#a78bfa", fontSize: "12px", letterSpacing: "3px", textTransform: "uppercase", fontFamily: "'Courier New', monospace" }}>Q {current + 1}/{questions.length}</span>
            <div style={{ background: timeLeft <= 5 ? "rgba(239,68,68,0.2)" : "rgba(167,139,250,0.15)", border: `1px solid ${timeLeft <= 5 ? "#ef4444" : "#a78bfa"}`, borderRadius: "10px", padding: "6px 14px", color: timeLeft <= 5 ? "#fca5a5" : "#c4b5fd", fontFamily: "'Courier New', monospace", fontSize: "18px", fontWeight: "700", minWidth: "52px", textAlign: "center" }}>
              {timeLeft}s
            </div>
            <span style={{ color: "#60a5fa", fontSize: "12px", letterSpacing: "3px", textTransform: "uppercase", fontFamily: "'Courier New', monospace" }}>Score: {score}</span>
          </div>

          <div style={{ height: "4px", background: "rgba(255,255,255,0.1)", borderRadius: "2px", marginBottom: "12px", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${progressPct}%`, background: "linear-gradient(90deg, #a78bfa, #60a5fa)", borderRadius: "2px", transition: "width 0.4s ease" }} />
          </div>
          <div style={{ height: "4px", background: "rgba(255,255,255,0.1)", borderRadius: "2px", marginBottom: "24px", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${timerPct}%`, background: timeLeft <= 5 ? "linear-gradient(90deg,#ef4444,#f97316)" : "linear-gradient(90deg,#22c55e,#60a5fa)", borderRadius: "2px", transition: "width 1s linear" }} />
          </div>

          <p style={{ color: "#f1f5f9", fontSize: "20px", lineHeight: "1.6", marginBottom: "28px", fontWeight: "600" }}>{q.question}</p>

          {q.options.map((option) => (
            <button key={option} style={getOptionStyle(option)} onClick={() => handleSelect(option)}
              onMouseEnter={(e) => { if (!answered) e.currentTarget.style.background = "rgba(167,139,250,0.15)"; }}
              onMouseLeave={(e) => { if (!answered) e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}>
              {option}
            </button>
          ))}

          {answered && (
            <>
              {selected === "__timeout__" && (
                <p style={{ color: "#fca5a5", textAlign: "center", marginTop: "12px", fontSize: "14px" }}>
                   Time's up! Answer: <strong>{q.answer}</strong>
                </p>
              )}
              <button onClick={handleNextQ} style={{ marginTop: "20px", padding: "14px 32px", borderRadius: "12px", border: "none", background: "linear-gradient(135deg, #a78bfa, #60a5fa)", color: "#fff", fontSize: "16px", fontWeight: "600", cursor: "pointer", width: "100%", letterSpacing: "1px" }}>
                {current + 1 >= questions.length ? "See Results →" : "Next Question →"}
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  // ─── RESULT PAGE ───
  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Georgia', serif", padding: "20px" }}>
      <div style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "24px", padding: "40px", maxWidth: "620px", width: "100%", boxShadow: "0 25px 50px rgba(0,0,0,0.4)" }}>
        <div style={{ textAlign: "center", marginBottom: "8px", fontSize: "48px" }}>🎉</div>
        <p style={{ color: "#f1f5f9", fontSize: "28px", fontWeight: "700", textAlign: "center", margin: "0 0 4px" }}>Quiz Complete!</p>
        <p style={{ color: "#94a3b8", textAlign: "center", fontSize: "14px", marginBottom: "4px" }}>
           {name} &nbsp;|&nbsp;  {dept} &nbsp;|&nbsp;  {rollNo}
        </p>
        <p style={{ color: "#a78bfa", fontSize: "56px", fontWeight: "700", textAlign: "center", margin: "12px 0" }}>{score}/{questions.length}</p>
        {isNewHigh && (
          <div style={{ textAlign: "center", marginBottom: "12px" }}>
            <span style={{ background: "linear-gradient(135deg, #f59e0b, #ef4444)", color: "#fff", fontSize: "12px", fontWeight: "700", padding: "4px 14px", borderRadius: "20px", letterSpacing: "1px" }}> NEW HIGH SCORE!</span>
          </div>
        )}
        <p style={{ color: "#94a3b8", textAlign: "center", fontSize: "15px", marginBottom: "20px" }}>{getMessage()}</p>

        {highScores.length > 0 && (
          <div style={{ background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.3)", borderRadius: "16px", padding: "16px 20px", marginBottom: "20px" }}>
            <p style={{ color: "#a78bfa", fontSize: "11px", fontWeight: "800", letterSpacing: "3px", textTransform: "uppercase", fontFamily: "'Courier New', monospace", marginBottom: "10px", marginTop: 0 }}> Top Scores</p>
            {highScores.map((entry, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", color: "#c4b5fd", fontSize: "14px", padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <span>#{i + 1} {entry.name} — {entry.dept}</span>
                <span style={{ color: "#a78bfa", fontWeight: "700" }}>{entry.score}/{entry.total}</span>
              </div>
            ))}
          </div>
        )}

        <button onClick={handleRestart} style={{ padding: "14px 32px", borderRadius: "12px", border: "none", background: "linear-gradient(135deg, #a78bfa, #60a5fa)", color: "#fff", fontSize: "16px", fontWeight: "600", cursor: "pointer", width: "100%", marginTop: "8px" }}>
          Try Again 
        </button>
      </div>
    </div>
  );
}