import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, PlayCircle, Trophy, BarChart2, Star } from "lucide-react";
import { useTheme } from "../theme/ThemeProvider";

/* ─────────────────────────────────────────────
   Styles
   ───────────────────────────────────────────── */
const css = `
  .weekly-root {
    --accent:       #8B5CF6; /* Purple for weekly tracking */
    --accent-glow:  rgba(139,92,246,0.3);
    --surface:      rgba(10,16,28,0.72);
    --surface-hov:  rgba(139,92,246,0.07);
    --border:       rgba(139,92,246,0.14);
    --border-hov:   rgba(139,92,246,0.32);
    --text:         #E8F0FE;
    --muted:        #7B8DB0;
    --dim:          #3D4F6B;
    --bg-main:      #050810;
  }
  .weekly-root.is-light {
    --accent:       #7C3AED;
    --accent-glow:  rgba(124,58,237,0.2);
    --surface:      rgba(255,255,255,0.85);
    --surface-hov:  rgba(124,58,237,0.08);
    --border:       rgba(0,0,0,0.08);
    --border-hov:   rgba(0,0,0,0.15);
    --text:         #0F172A;
    --muted:        #475569;
    --dim:          #94A3B8;
    --bg-main:      #f8fafc;
  }

  .weekly-page {
    min-height: 100vh;
    padding: 120px 24px 80px;
    background-color: var(--bg-main);
    display: flex; flex-direction: column; align-items: center;
    position: relative; overflow: hidden;
  }

  .weekly-bg-glow {
    position: absolute; width: 600px; height: 600px;
    background: radial-gradient(circle, var(--accent-glow) 0%, transparent 70%);
    top: -200px; left: 50%; transform: translateX(-50%);
    pointer-events: none; z-index: 0; filter: blur(60px);
  }

  .weekly-header { text-align: center; max-width: 700px; margin-bottom: 48px; z-index: 1; }
  .weekly-title {
    font-family: 'Syne', sans-serif; font-size: 3rem; font-weight: 800;
    color: var(--text); margin-bottom: 16px; letter-spacing: -0.02em; line-height: 1.1;
  }
  .weekly-subtitle { font-family: 'DM Sans', sans-serif; font-size: 1.1rem; color: var(--muted); line-height: 1.6; }

  /* Two Column Layout for Desktop */
  .weekly-layout {
    display: flex; gap: 32px; max-width: 1200px; width: 100%; z-index: 1;
    align-items: flex-start;
  }
  .weekly-main { flex: 2; display: flex; flex-direction: column; gap: 24px; }
  .weekly-sidebar { flex: 1; display: flex; flex-direction: column; gap: 24px; }

  /* Common Card Style */
  .weekly-card {
    background: var(--surface);
    backdrop-filter: blur(24px) saturate(1.8); -webkit-backdrop-filter: blur(24px) saturate(1.8);
    border: 1px solid var(--border); border-radius: 24px;
    padding: 32px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.05);
  }

  /* Current Week Test Focus */
  .weekly-hero-test {
    position: relative; overflow: hidden;
    border-color: var(--accent); box-shadow: 0 15px 50px rgba(139,92,246,0.15);
  }
  .weekly-hero-test::before {
    content: ''; position: absolute; top: 0; right: 0; bottom: 0; width: 50%;
    background: linear-gradient(270deg, var(--surface-hov) 0%, transparent 100%);
    pointer-events: none;
  }

  .weekly-hero-badge {
    display: inline-flex; align-items: center; gap: 6px;
    background: var(--accent); color: white;
    padding: 6px 14px; border-radius: 20px;
    font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;
    margin-bottom: 16px;
  }

  .weekly-h2 {
    font-family: 'Syne', sans-serif; font-size: 2rem; font-weight: 700;
    color: var(--text); margin-bottom: 12px; line-height: 1.2;
  }
  .weekly-p { font-family: 'DM Sans', sans-serif; font-size: 1rem; color: var(--muted); margin-bottom: 32px; line-height: 1.5; max-width: 80%; }

  .weekly-hero-meta { display: flex; gap: 24px; margin-bottom: 32px; }
  .w-hm-item { display: flex; align-items: center; gap: 8px; font-size: 0.9rem; color: var(--dim); font-weight: 500; }

  .w-btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    padding: 14px 28px; border-radius: 12px; font-size: 1rem; font-weight: 600;
    font-family: 'DM Sans', sans-serif; transition: all 0.2s ease; border: none; cursor: pointer;
    background: linear-gradient(135deg, var(--accent), #6D28D9); color: white;
    box-shadow: 0 4px 16px rgba(139,92,246,0.3);
  }
  .w-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(139,92,246,0.45); }

  /* Past Results List */
  .w-sect-title {
    font-family: 'Syne', sans-serif; font-size: 1.3rem; font-weight: 700;
    color: var(--text); margin-bottom: 20px; display: flex; align-items: center; gap: 10px;
  }

  .w-history-list { display: flex; flex-direction: column; gap: 12px; }
  .w-history-item {
    display: flex; align-items: center; justify-content: space-between;
    padding: 16px; border-radius: 16px;
    background: var(--surface-hov); border: 1px solid var(--border);
    transition: all 0.2s;
  }
  .w-history-item:hover { border-color: var(--border-hov); background: rgba(139,92,246,0.1); }
  
  .w-hi-info h4 { font-family: 'DM Sans', sans-serif; font-size: 1rem; font-weight: 600; color: var(--text); margin-bottom: 4px; }
  .w-hi-info p { font-size: 0.8rem; color: var(--dim); }
  
  .w-hi-score {
    display: flex; align-items: center; gap: 6px;
    font-size: 1.1rem; font-weight: 700; color: var(--accent); font-family: 'Syne', sans-serif;
  }

  /* Sidebar Stats */
  .w-stat-grid { display: grid; grid-template-columns: 1fr; gap: 16px; }
  .w-stat-box {
    padding: 20px; border-radius: 16px;
    background: rgba(139,92,246,0.05); border: 1px solid var(--border);
    display: flex; flex-direction: column; gap: 8px;
  }
  .w-stat-box .icon { color: var(--accent); }
  .w-stat-label { font-size: 0.85rem; color: var(--dim); font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em; }
  .w-stat-val { font-family: 'Syne', sans-serif; font-size: 2rem; font-weight: 800; color: var(--text); }

  @media (max-width: 900px) {
    .weekly-layout { flex-direction: column; }
    .weekly-main, .weekly-sidebar { width: 100%; }
    .weekly-p { max-width: 100%; }
    .w-stat-grid { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 640px) {
    .weekly-title { font-size: 2.2rem; }
    .weekly-hero-meta { flex-direction: column; gap: 12px; }
    .w-stat-grid { grid-template-columns: 1fr; }
  }
`;

const HISTORY = [
    { id: 1, title: "Week 12: Advanced Algorithms", date: "Oct 24, 2025", score: "92%" },
    { id: 2, title: "Week 11: System Design", date: "Oct 17, 2025", score: "88%" },
    { id: 3, title: "Week 10: Data Modeling", date: "Oct 10, 2025", score: "95%" },
];

export default function WeeklyTest() {
    const { isDark } = useTheme();

    return (
        <>
            <style>{css}</style>
            <div className={`weekly-root ${!isDark ? 'is-light' : ''}`}>
                <div className="weekly-page">
                    <div className="weekly-bg-glow" />

                    <motion.div
                        className="weekly-header"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <h1 className="weekly-title">Weekly Evaluation</h1>
                        <p className="weekly-subtitle">
                            Consistent practice leads to mastery. Take your scheduled weekly test to track your growth.
                        </p>
                    </motion.div>

                    <div className="weekly-layout">
                        <motion.div
                            className="weekly-main"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            {/* Featured Current Test */}
                            <div className="weekly-card weekly-hero-test">
                                <div className="weekly-hero-badge">
                                    <Star size={14} /> Active Now
                                </div>
                                <h2 className="weekly-h2">Week 13: Full Stack Integration</h2>
                                <p className="weekly-p">
                                    This week's test evaluates your understanding of connecting React frontends with Node.js APIs and managing state globally.
                                </p>

                                <div className="weekly-hero-meta">
                                    <div className="w-hm-item"><Calendar size={18} /> Due: Sunday, 11:59 PM</div>
                                    <div className="w-hm-item"><PlayCircle size={18} /> 45 Minutes</div>
                                </div>

                                <button className="w-btn">
                                    Start Weekly Test <ArrowRight size={18} />
                                </button>
                            </div>

                            {/* Past Tests */}
                            <div className="weekly-card">
                                <h3 className="w-sect-title"><Trophy size={20} className="icon" /> Performance History</h3>
                                <div className="w-history-list">
                                    {HISTORY.map((item) => (
                                        <div key={item.id} className="w-history-item">
                                            <div className="w-hi-info">
                                                <h4>{item.title}</h4>
                                                <p>{item.date}</p>
                                            </div>
                                            <div className="w-hi-score">
                                                {item.score}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            className="weekly-sidebar"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <div className="weekly-card">
                                <h3 className="w-sect-title"><BarChart2 size={20} className="icon" /> Overview</h3>
                                <div className="w-stat-grid">
                                    <div className="w-stat-box">
                                        <span className="w-stat-label">Average Score</span>
                                        <span className="w-stat-val">91.6%</span>
                                    </div>
                                    <div className="w-stat-box">
                                        <span className="w-stat-label">Tests Completed</span>
                                        <span className="w-stat-val">12</span>
                                    </div>
                                    <div className="w-stat-box">
                                        <span className="w-stat-label">Current Streak</span>
                                        <span className="w-stat-val">12 Wks</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </>
    );
}
