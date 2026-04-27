import React, { useState } from "react";
import { motion } from "framer-motion";
import { Zap, Clock, Target, ArrowRight, Activity } from "lucide-react";
import { useTheme } from "../theme/ThemeProvider";

/* ─────────────────────────────────────────────
   Styles
   ───────────────────────────────────────────── */
const css = `
  .skill-root {
    --accent:       #F59E0B; /* Orange tone for skills */
    --accent-glow:  rgba(245,158,11,0.3);
    --surface:      rgba(10,16,28,0.72);
    --surface-hov:  rgba(245,158,11,0.07);
    --border:       rgba(245,158,11,0.14);
    --border-hov:   rgba(245,158,11,0.32);
    --text:         #E8F0FE;
    --muted:        #7B8DB0;
    --dim:          #3D4F6B;
    --bg-main:      #050810;
  }
  .skill-root.is-light {
    --accent:       #D97706;
    --accent-glow:  rgba(217,119,6,0.2);
    --surface:      rgba(255,255,255,0.85);
    --surface-hov:  rgba(217,119,6,0.08);
    --border:       rgba(0,0,0,0.08);
    --border-hov:   rgba(0,0,0,0.15);
    --text:         #0F172A;
    --muted:        #475569;
    --dim:          #94A3B8;
    --bg-main:      #f8fafc;
  }

  /* Reusing similar layout logic as Assignment for consistency */
  .skill-page {
    min-height: 100vh;
    padding: 120px 24px 80px;
    background-color: var(--bg-main);
    display: flex; flex-direction: column; align-items: center;
    position: relative; overflow: hidden;
  }

  .skill-bg-glow {
    position: absolute; width: 600px; height: 600px;
    background: radial-gradient(circle, var(--accent-glow) 0%, transparent 70%);
    top: -200px; left: 50%; transform: translateX(-50%);
    pointer-events: none; z-index: 0; filter: blur(60px);
  }

  .skill-header { text-align: center; max-width: 700px; margin-bottom: 48px; z-index: 1; }
  .skill-title {
    font-family: 'Syne', sans-serif; font-size: 3rem; font-weight: 800;
    color: var(--text); margin-bottom: 16px; letter-spacing: -0.02em; line-height: 1.1;
  }
  .skill-subtitle { font-family: 'DM Sans', sans-serif; font-size: 1.1rem; color: var(--muted); line-height: 1.6; }

  .skill-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 24px; max-width: 1200px; width: 100%; z-index: 1;
  }

  .skill-card {
    background: var(--surface);
    backdrop-filter: blur(24px) saturate(1.8); -webkit-backdrop-filter: blur(24px) saturate(1.8);
    border: 1px solid var(--border); border-radius: 24px;
    padding: 24px; display: flex; flex-direction: column;
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: 0 10px 40px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.05);
    position: relative;
    overflow: hidden;
  }

  .skill-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px;
    background: linear-gradient(90deg, var(--accent), transparent);
  }

  .skill-card:hover {
    transform: translateY(-4px); border-color: var(--border-hov);
    box-shadow: 0 15px 45px rgba(0,0,0,0.15), 0 0 0 1px var(--accent-glow);
  }

  .skill-card-top { display: flex; align-items: center; gap: 16px; margin-bottom: 16px; }
  .skill-icon-wrap {
    width: 48px; height: 48px; border-radius: 12px;
    background: linear-gradient(135deg, var(--surface-hov), transparent);
    border: 1px solid var(--border); color: var(--accent);
    display: flex; align-items: center; justify-content: center;
    box-shadow: inset 0 0 12px var(--accent-glow);
  }

  .skill-card-title {
    font-family: 'Syne', sans-serif; font-size: 1.25rem; font-weight: 700;
    color: var(--text); line-height: 1.2;
  }

  .skill-meta { display: flex; flex-direction: column; gap: 10px; margin-bottom: 24px; flex: 1; }
  .skill-meta-row { display: flex; justify-content: space-between; align-items: center; }
  .skill-meta-label { font-size: 0.85rem; color: var(--dim); display: flex; align-items: center; gap: 6px; }
  .skill-meta-val { font-size: 0.85rem; font-weight: 600; color: var(--text); }

  .skill-action-btn {
    width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px;
    padding: 12px; border-radius: 12px; font-size: 0.9rem; font-weight: 600;
    font-family: 'DM Sans', sans-serif; transition: all 0.2s ease; border: none; cursor: pointer;
    background: linear-gradient(135deg, var(--accent), #B45309); color: white;
    box-shadow: 0 4px 16px rgba(245,158,11,0.25);
  }
  .skill-action-btn:hover {
    transform: translateY(-2px); box-shadow: 0 6px 20px rgba(245,158,11,0.4);
  }

  @media (max-width: 640px) { .skill-title { font-size: 2.2rem; } }
`;

const SKILL_TESTS = [
    { id: 1, title: "Logical Reasoning", icon: <Activity />, questions: 25, duration: "45 Mins", difficulty: "Medium" },
    { id: 2, title: "Programming Logic", icon: <Zap />, questions: 15, duration: "60 Mins", difficulty: "Hard" },
    { id: 3, title: "Quantitative Aptitude", icon: <Target />, questions: 30, duration: "50 Mins", difficulty: "Medium" },
    { id: 4, title: "Verbal Ability", icon: <Clock />, questions: 40, duration: "30 Mins", difficulty: "Easy" },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function SkillTest() {
    const { isDark } = useTheme();

    return (
        <>
            <style>{css}</style>
            <div className={`skill-root ${!isDark ? 'is-light' : ''}`}>
                <div className="skill-page">
                    <div className="skill-bg-glow" />

                    <motion.div
                        className="skill-header"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <h1 className="skill-title">Skill Assessment</h1>
                        <p className="skill-subtitle">
                            Test your proficiency in various subjects to discover your strengths and ideal career paths.
                        </p>
                    </motion.div>

                    <motion.div
                        className="skill-grid"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {SKILL_TESTS.map((test) => (
                            <motion.div key={test.id} className="skill-card" variants={itemVariants}>
                                <div className="skill-card-top">
                                    <div className="skill-icon-wrap">
                                        {test.icon}
                                    </div>
                                    <h3 className="skill-card-title">{test.title}</h3>
                                </div>

                                <div className="skill-meta">
                                    <div className="skill-meta-row">
                                        <span className="skill-meta-label"><Target size={14} /> Questions</span>
                                        <span className="skill-meta-val">{test.questions}</span>
                                    </div>
                                    <div className="skill-meta-row">
                                        <span className="skill-meta-label"><Clock size={14} /> Duration</span>
                                        <span className="skill-meta-val">{test.duration}</span>
                                    </div>
                                    <div className="skill-meta-row">
                                        <span className="skill-meta-label"><Activity size={14} /> Difficulty</span>
                                        <span className="skill-meta-val" style={{
                                            color: test.difficulty === 'Hard' ? '#EF4444' : test.difficulty === 'Medium' ? 'var(--accent)' : '#10B981'
                                        }}>{test.difficulty}</span>
                                    </div>
                                </div>

                                <button className="skill-action-btn">
                                    Start Test <ArrowRight size={16} />
                                </button>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div >
        </>
    );
}
