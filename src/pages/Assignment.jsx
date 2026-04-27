import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, RefreshCw, Compass } from "lucide-react";
import { useTheme } from "../theme/ThemeProvider";
import Assessment from "../components/Assessment";
import { buildAptitudeScores, getRecommendations } from "../data/careers";

/* ─────────────────────────────────────────────
   Styles
   ───────────────────────────────────────────── */
const css = `
  .asmnt-root {
    --accent:       #4FC3F7;
    --accent-glow:  rgba(79,195,247,0.3);
    --surface:      rgba(10,16,28,0.72);
    --surface-hov:  rgba(79,195,247,0.07);
    --border:       rgba(99,179,237,0.14);
    --border-hov:   rgba(99,179,237,0.32);
    --text:         #E8F0FE;
    --muted:        #7B8DB0;
    --dim:          #3D4F6B;
    --bg-main:      #050810;
  }
  .asmnt-root.is-light {
    --accent:       #0288D1;
    --accent-glow:  rgba(2,136,209,0.2);
    --surface:      rgba(255,255,255,0.85);
    --surface-hov:  rgba(2,136,209,0.08);
    --border:       rgba(0,0,0,0.08);
    --border-hov:   rgba(0,0,0,0.15);
    --text:         #0F172A;
    --muted:        #475569;
    --dim:          #94A3B8;
    --bg-main:      #f8fafc;
  }

  .asmnt-page {
    min-height: 100vh;
    padding: 120px 24px 80px;
    background-color: var(--bg-main);
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    overflow: hidden;
  }

  .asmnt-bg-glow {
    position: absolute;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, var(--accent-glow) 0%, transparent 70%);
    top: -200px;
    left: 50%;
    transform: translateX(-50%);
    pointer-events: none;
    z-index: 0;
    filter: blur(60px);
  }

  .asmnt-header {
    text-align: center;
    max-width: 700px;
    margin-bottom: 48px;
    z-index: 1;
  }

  .asmnt-title {
    font-family: 'Syne', sans-serif;
    font-size: 3rem;
    font-weight: 800;
    color: var(--text);
    margin-bottom: 16px;
    letter-spacing: -0.02em;
    line-height: 1.1;
  }
  @media (max-width: 640px) {
    .asmnt-title { font-size: 2.2rem; }
  }

  .asmnt-subtitle {
    font-family: 'DM Sans', sans-serif;
    font-size: 1.1rem;
    color: var(--muted);
    line-height: 1.6;
  }

  /* Container for Assessment Component to fit theme */
  .asmnt-test-container {
    background: var(--surface);
    backdrop-filter: blur(24px) saturate(1.8);
    -webkit-backdrop-filter: blur(24px) saturate(1.8);
    border: 1px solid var(--border);
    border-radius: 24px;
    padding: 40px;
    width: 100%;
    max-width: 800px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.05);
    z-index: 1;
  }
  @media (max-width: 640px) {
    .asmnt-test-container { padding: 24px; }
  }

  /* Hero Intro Card */
  .asmnt-intro-card {
    text-align: center;
    display: flex; flex-direction: column; align-items: center; gap: 24px;
  }
  .asmnt-intro-icon {
    width: 80px; height: 80px; border-radius: 50%;
    background: linear-gradient(135deg, var(--surface-hov), transparent);
    border: 1px solid var(--border); color: var(--accent);
    display: flex; align-items: center; justify-content: center;
    box-shadow: inset 0 0 20px var(--accent-glow);
  }

  .btn-primary {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    padding: 14px 28px; border-radius: 12px; font-size: 1.05rem; font-weight: 600;
    font-family: 'DM Sans', sans-serif; transition: all 0.2s ease; border: none; cursor: pointer;
    background: linear-gradient(135deg, var(--accent), #0288D1); color: white;
    box-shadow: 0 4px 16px rgba(79,195,247,0.3);
  }
  .btn-primary:hover {
    transform: translateY(-2px); box-shadow: 0 6px 20px rgba(79,195,247,0.45);
  }

  /* Results styling */
  .asmnt-results { width: 100%; display: flex; flex-direction: column; gap: 24px; }
  .asmnt-result-card {
    background: var(--surface-hov);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 24px;
    display: flex; flex-direction: column; gap: 12px;
  }
  .asmnt-result-header {
    display: flex; justify-content: space-between; align-items: flex-start;
  }
  .asmnt-result-title {
    font-family: 'Syne', sans-serif; font-size: 1.5rem; font-weight: 700; color: var(--text);
  }
  .asmnt-match-badge {
    background: linear-gradient(135deg, var(--accent), #0288D1); color: white;
    padding: 4px 12px; border-radius: 20px; font-size: 0.85rem; font-weight: 700;
  }
  .asmnt-result-desc { color: var(--muted); font-size: 0.95rem; line-height: 1.5; }
  .asmnt-skills { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
  .asmnt-skill-pill {
    background: rgba(255,255,255,0.05); border: 1px solid var(--border);
    padding: 4px 10px; border-radius: 8px; font-size: 0.75rem; color: var(--dim);
  }
  
  .asmnt-controls {
    display: flex; justify-content: space-between; width: 100%; margin-top: 24px;
  }
  .btn-ghost {
    background: transparent; border: none; color: var(--dim);
    display: inline-flex; align-items: center; gap: 8px; font-size: 0.9rem;
    cursor: pointer; transition: color 0.2s;
  }
  .btn-ghost:hover { color: var(--text); }

`;

export default function Assignment() {
  const { isDark } = useTheme();

  const [view, setView] = useState("intro"); // "intro", "test", "results"
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState([]);

  const handleTestStart = () => {
    setView("test");
  };

  const handleTestSubmit = (data) => {
    setIsLoading(true);

    // Process test
    const { profile, aptitudeAnswers } = data;
    const scores = buildAptitudeScores(aptitudeAnswers);
    const recs = getRecommendations(profile, scores);

    // Fake network delay for UX
    setTimeout(() => {
      setResults(recs);
      setIsLoading(false);
      setView("results");
    }, 1500);
  };

  const handleRetake = () => {
    setView("intro");
    setResults([]);
  };

  return (
    <>
      <style>{css}</style>
      <div className={`asmnt-root ${!isDark ? 'is-light' : ''}`}>
        <div className="asmnt-page">
          <div className="asmnt-bg-glow" />

          <motion.div
            className="asmnt-header"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="asmnt-title">Career Aptitude Test</h1>
            <p className="asmnt-subtitle">
              Take this interactive assignment to discover the career paths that best align with your skills and passions.
            </p>
          </motion.div>

          <motion.div
            className="asmnt-test-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 24 }}
          >
            {view === "intro" && (
              <div className="asmnt-intro-card animate-fade">
                <div className="asmnt-intro-icon">
                  <Compass size={40} />
                </div>
                <h2 style={{ fontSize: '1.5rem', color: 'var(--text)', fontWeight: '700' }}>Ready to find your calling?</h2>
                <p style={{ color: 'var(--muted)', maxWidth: '500px' }}>
                  This short aptitude assignment will analyze your interests and working style to recommend 3 personalized career roadmaps.
                </p>
                <button className="btn-primary" onClick={handleTestStart}>
                  Begin Assignment
                </button>
              </div>
            )}

            {view === "test" && (
              <Assessment onSubmit={handleTestSubmit} isLoading={isLoading} />
            )}

            {view === "results" && (
              <div className="asmnt-results animate-fade">
                <h2 style={{ fontSize: '1.5rem', color: 'var(--text)', fontWeight: '700', marginBottom: '16px' }}>Your Ideal Paths</h2>

                {results.map((rec, index) => (
                  <motion.div
                    key={rec.id}
                    className="asmnt-result-card"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.15 }}
                  >
                    <div className="asmnt-result-header">
                      <h3 className="asmnt-result-title">{rec.name}</h3>
                      <div className="asmnt-match-badge">{rec.matchPercentage}% Match</div>
                    </div>
                    <p className="asmnt-result-desc">{rec.description}</p>
                    <div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text)', fontWeight: 600 }}>Key Skills:</span>
                      <div className="asmnt-skills">
                        {rec.skills.slice(0, 4).map(s => <span key={s} className="asmnt-skill-pill">{s}</span>)}
                      </div>
                    </div>
                  </motion.div>
                ))}

                <div className="asmnt-controls">
                  <button className="btn-ghost" onClick={handleRetake}>
                    <RefreshCw size={16} /> Retake Assignment
                  </button>
                  <button className="btn-ghost" onClick={() => window.location.href = "/"}>
                    <ArrowLeft size={16} /> Back to Dashboard
                  </button>
                </div>
              </div>
            )}
          </motion.div>

        </div>
      </div>
    </>
  );
}
