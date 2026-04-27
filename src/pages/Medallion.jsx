import React from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, ExternalLink } from "lucide-react";
import { useTheme } from "../theme/ThemeProvider";

/* ─────────────────────────────────────────────
   Styles
   ───────────────────────────────────────────── */
const css = `
  .medallion-root {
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
  .medallion-root.is-light {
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

  .medallion-page {
    min-height: 100vh;
    padding: 120px 24px 80px;
    background-color: var(--bg-main);
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    overflow: hidden;
  }

  .medallion-bg-glow {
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

  .medallion-header {
    text-align: center;
    max-width: 700px;
    margin-bottom: 64px;
    z-index: 1;
  }

  .medallion-title {
    font-family: 'Syne', sans-serif;
    font-size: 3rem;
    font-weight: 800;
    color: var(--text);
    margin-bottom: 16px;
    letter-spacing: -0.02em;
    line-height: 1.1;
  }
  @media (max-width: 640px) {
    .medallion-title { font-size: 2.2rem; }
  }

  .medallion-subtitle {
    font-family: 'DM Sans', sans-serif;
    font-size: 1.1rem;
    color: var(--muted);
    line-height: 1.6;
  }

  .medallion-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 32px;
    max-width: 1200px;
    width: 100%;
    z-index: 1;
  }

  /* Specific positioning for 5 items (3 top, 2 bottom centered) */
  .medallion-row-top {
    display: flex;
    justify-content: center;
    gap: 32px;
    width: 100%;
    flex-wrap: wrap;
  }
  .medallion-row-bottom {
    display: flex;
    justify-content: center;
    gap: 32px;
    width: 100%;
    flex-wrap: wrap;
    margin-top: -10px; /* Slight overlap for styling */
  }

  .medallion-card {
    background: var(--surface);
    backdrop-filter: blur(24px) saturate(1.8);
    -webkit-backdrop-filter: blur(24px) saturate(1.8);
    border: 1px solid var(--border);
    border-radius: 24px;
    padding: 32px 24px;
    width: 300px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: 0 10px 40px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.05);
    position: relative;
    overflow: hidden;
  }

  .medallion-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; height: 100px;
    background: linear-gradient(180deg, var(--surface-hov) 0%, transparent 100%);
    pointer-events: none;
    border-radius: 24px 24px 0 0;
  }

  .medallion-card:hover {
    transform: translateY(-8px);
    border-color: var(--border-hov);
    box-shadow: 0 20px 50px rgba(0,0,0,0.2), 0 0 0 1px var(--accent-glow);
  }

  .medallion-avatar-wrap {
    position: relative;
    margin-bottom: 20px;
  }

  .medallion-avatar {
    width: 110px;
    height: 110px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--surface), var(--bg-main));
    border: 2px solid var(--border);
    padding: 4px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.15);
    position: relative;
    z-index: 2;
    transition: all 0.3s ease;
  }

  .medallion-card:hover .medallion-avatar {
    border-color: var(--accent);
    box-shadow: 0 8px 32px var(--accent-glow);
    padding: 2px;
  }

  .medallion-avatar-inner {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    overflow: hidden;
    background: linear-gradient(135deg, var(--accent), #0288D1);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 2.5rem;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
  }

  .medallion-avatar-inner img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .medallion-role-badge {
    position: absolute;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    background: linear-gradient(135deg, var(--accent), #0288D1);
    color: white;
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    padding: 4px 12px;
    border-radius: 20px;
    z-index: 3;
    white-space: nowrap;
    text-transform: uppercase;
    box-shadow: 0 4px 12px var(--accent-glow);
  }

  .medallion-name {
    font-family: 'Syne', sans-serif;
    font-size: 1.4rem;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 8px;
    letter-spacing: -0.01em;
  }

  .medallion-bio {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.85rem;
    color: var(--muted);
    margin-bottom: 24px;
    line-height: 1.5;
  }

  .medallion-links {
    display: flex;
    gap: 12px;
    width: 100%;
  }

  .medallion-link-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 10px 0;
    border-radius: 12px;
    font-size: 0.85rem;
    font-weight: 600;
    font-family: 'DM Sans', sans-serif;
    text-decoration: none;
    transition: all 0.2s ease;
  }

  .medallion-email-btn {
    background: var(--surface-hov);
    color: var(--text);
    border: 1px solid var(--border);
  }
  .medallion-email-btn:hover {
    background: rgba(79,195,247,0.1);
    border-color: var(--accent);
    color: var(--accent);
  }

  .medallion-linkedin-btn {
    background: linear-gradient(135deg, var(--accent), #0288D1);
    color: white;
    border: none;
    box-shadow: 0 4px 16px rgba(79,195,247,0.25);
  }
  .medallion-linkedin-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(79,195,247,0.4);
  }

  @media (max-width: 1024px) {
    .medallion-card { width: 280px; }
    .medallion-row-top, .medallion-row-bottom { gap: 24px; }
  }

  @media (max-width: 768px) {
    .medallion-grid { flex-direction: column; align-items: center; }
    .medallion-row-top, .medallion-row-bottom { flex-direction: column; align-items: center; margin-top: 0; gap: 32px; }
    .medallion-card { width: 100%; max-width: 320px; }
  }
`;

// Placeholder team data
const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Abdul Faizaan",
    role: "Project Lead",
    bio: "Visionary behind CareerCompass, driving the platform's strategic direction and educational impact.",
    email: "faizaanoffice@gmail.com",
    linkedin: "https://linkedin.com/in/alexrivera",
    image: ""
  },
  {
    id: 2,
    name: "Hriti Saho",
    role: "Lead Developer",
    bio: "Architecting robust scalable solutions and crafting seamless user experiences across the stack.",
    email: "hritik1992.sahu@gmail.com",
    linkedin: "https://www.linkedin.com/in/hritik-sahu-be/",
    image: ""
  },
  {
    id: 3,
    name: "Gaurav Singh",
    role: "UI/UX Designer",
    bio: "Translating complex educational pathways into intuitive, engaging, and beautiful interfaces.",
    email: "[EMAIL_ADDRESS]",
    linkedin: "https://www.linkedin.com/in/gaurav-bhati-72b9a53b2/",
    image: ""
  },
  {
    id: 4,
    name: "Piyush",
    role: "Data Scientist",
    bio: "Building intelligent assessment models matching students with their optimal career tracks.",
    email: "maya@careercompass.com",
    linkedin: "https://linkedin.com/in/mayapatel",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop"
  },
  {
    id: 5,
    name: "Nishant",
    role: "Content Strategist",
    bio: "Curating rich, accurate career data and crafting compelling educational content and roadmaps.",
    email: "evan@careercompass.com",
    linkedin: "https://linkedin.com/in/evanwright",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1, y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 }
  }
};

export default function Medallion() {
  const { isDark } = useTheme();

  return (
    <>
      <style>{css}</style>
      <div className={`medallion-root ${!isDark ? 'is-light' : ''}`}>
        <div className="medallion-page">
          <div className="medallion-bg-glow" />

          <motion.div
            className="medallion-header"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="medallion-title">Meet the Team</h1>
            <p className="medallion-subtitle">
              The passionate minds behind CareerCompass, dedicated to guiding students toward fulfilling futures.
            </p>
          </motion.div>

          {/* 
            5 items layout: 3 on top row, 2 on bottom row 
            Allows for a "Medallion" display configuration 
          */}
          <motion.div
            className="medallion-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="medallion-row-top">
              {TEAM_MEMBERS.slice(0, 3).map((member) => (
                <MedallionCard key={member.id} member={member} />
              ))}
            </div>
            <div className="medallion-row-bottom">
              {TEAM_MEMBERS.slice(3, 5).map((member) => (
                <MedallionCard key={member.id} member={member} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}

function MedallionCard({ member }) {
  return (
    <motion.div className="medallion-card" variants={itemVariants}>
      <div className="medallion-avatar-wrap">
        <div className="medallion-avatar">
          <div className="medallion-avatar-inner">
            {member.image ? (
              <img src={member.image} alt={member.name} />
            ) : (
              member.name.charAt(0)
            )}
          </div>
        </div>
        <div className="medallion-role-badge">
          {member.role}
        </div>
      </div>

      <h3 className="medallion-name">{member.name}</h3>
      <p className="medallion-bio">{member.bio}</p>

      <div className="medallion-links">
        <a
          href={`mailto:${member.email}`}
          className="medallion-link-btn medallion-email-btn"
          aria-label={`Email ${member.name}`}
        >
          <Mail size={16} /> Email
        </a>
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="medallion-link-btn medallion-linkedin-btn"
          aria-label={`${member.name}'s LinkedIn`}
        >
          <Linkedin size={16} /> LinkedIn
        </a>
      </div>
    </motion.div>
  );
}
