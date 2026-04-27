# About Career Compass

**Career Compass** is a comprehensive, intelligent career guidance and analytics platform designed to bridge the gap between a student's current educational trajectory and their optimal future career path.

By leveraging automated assessments and deep data analytics, the platform eliminates the guesswork from career planning and provides actionable, data-driven roadmaps for students, while offering powerful oversight tools for educators and administrators.

---

## 🎯 The Core Problem
Many students struggle to identify which careers align with their innate aptitudes, interests, and current educational streams. Traditional career counseling is often subjective and relies heavily on one-time conversations rather than continuous, measurable performance. 

**Career Compass solves this by:**
1. Continuously assessing student performance through interactive tests.
2. Mathematically matching their traits against real-world career requirements.
3. Generating step-by-step, actionable roadmaps to help them achieve their goals.

---

## 👥 User Roles & Workflows

The platform serves three distinct types of users, each with customized interfaces and permissions:

### 1. The Student
Students are the primary end-users. Their goal is to discover their ideal career and learn how to get there.
* **Onboarding & Profiling:** Students create an account and fill out their profile (Grade, Stream, Core Interest).
* **Assessments:** They take an initial "Career Fit Assessment" as well as periodic "Weekly Quizzes" or "Core Skills Tests" which cover domains like Math, Communication, Business, and Programming.
* **Recommendations:** The system's algorithm cross-references their profile data and test scores to generate top career matches (e.g., Software Engineer, Investment Banker, UI/UX Designer).
* **Roadmaps:** For every recommended career, students can view a detailed roadmap containing specific milestones, required skills, and direct links to YouTube tutorials and learning resources.

### 2. The Teacher
Teachers mentor students and monitor their academic progress.
* **Dashboard Overview:** Teachers can view their assigned students' performance metrics and recent test attempts.
* **Intervention:** By observing where a student excels or struggles (e.g., scoring low in logical reasoning but high in communication), teachers can provide targeted guidance.

### 3. The Administrator
Admins maintain the platform's infrastructure and oversee broad analytics.
* **Analytics Dashboard:** Admins have a high-level view of system health, including total registered users, total tests taken, and average platform scores.
* **Content Management:** Admins can view the "Question Bank" and stage new questions for future assessments.
* **System Monitoring:** They receive alerts for low question coverage in certain domains and can view recent login events.

---

## 🧠 How the Recommendation Engine Works

The true power of Career Compass lies in its backend **Recommendation Engine**, which relies on a deterministic scoring algorithm rather than simple decision trees.

When a student finishes an assessment, the system evaluates:
1. **Interest Match:** Does the career align with the student's stated passions?
2. **Stream Fit:** Does the student's current educational stream (e.g., Science, Commerce, Arts) logically lead to this career?
3. **Aptitude & Trait Signals (The Secret Sauce):** The system breaks down the student's test answers into specific traits (e.g., Analytical, Creative, Teamwork). These traits are then scored against the *required* traits for a specific career. 

The algorithm calculates a weighted average of these factors to generate a highly accurate **Match Percentage**.

---

## 🏗️ System Architecture Highlights

* **Frontend:** A highly responsive, modern React application that provides a premium user experience with dynamic animations (Framer Motion) and beautiful data visualizations.
* **Backend:** A robust Java Spring Boot server that securely handles authentication, mathematical processing, and state management. 
* **Security:** The platform uses stateless JSON Web Tokens (JWT) for secure authentication and BCrypt for password hashing. Test answers are verified entirely on the server to prevent cheating.
* **Flexible Data Modeling:** Leveraging PostgreSQL's JSON capabilities, the platform stores highly dynamic data (like multi-step career roadmaps) without requiring convoluted database schemas.
