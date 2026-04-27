-- ══════════════════════════════════════════════
-- Career Compass — Seed Data
-- ══════════════════════════════════════════════

-- Users are seeded by DataSeeder.java with proper BCrypt encoding

-- ══════════════════════════════════════════════
-- Questions (matching frontend TEST_BANK)
-- ══════════════════════════════════════════════
INSERT INTO questions (id, domain, trait, difficulty, prompt, options, answer_index, staged, created_at) VALUES
('prog_1', 'programming', 'tech', 'medium', 'Which data structure is best for implementing a queue?', '["Stack","Linked list","Tree","Graph"]', 1, false, CURRENT_TIMESTAMP),
('prog_2', 'programming', 'logic', 'medium', 'Time complexity of binary search on a sorted array is…', '["O(n)","O(log n)","O(n log n)","O(1)"]', 1, false, CURRENT_TIMESTAMP),
('prog_3', 'programming', 'logic', 'medium', 'In OOP, "encapsulation" primarily means…', '["Using many classes","Hiding internal state and exposing behavior via methods","Inheriting from a base class","Creating only static methods"]', 1, false, CURRENT_TIMESTAMP),
('prog_4', 'programming', 'tech', 'easy', 'Which HTTP method is typically used to create a new resource?', '["GET","POST","PUT","DELETE"]', 1, false, CURRENT_TIMESTAMP),
('prog_5', 'programming', 'tech', 'easy', 'Which of these is a JavaScript library for building UIs?', '["React","Django","Flask","Laravel"]', 0, false, CURRENT_TIMESTAMP),
('math_1', 'math', 'analytical', 'easy', 'If 3x + 2 = 11, what is x?', '["1","2","3","4"]', 2, false, CURRENT_TIMESTAMP),
('math_2', 'math', 'analytical', 'easy', 'Mean of 2, 4, 6, 8 is…', '["4","5","6","7"]', 1, false, CURRENT_TIMESTAMP),
('comm_1', 'communication', 'team', 'easy', 'In a team disagreement, the best first step is…', '["Ignore and continue","Listen to all viewpoints and clarify the goal","Escalate immediately","Vote without discussion"]', 1, false, CURRENT_TIMESTAMP),
('comm_2', 'communication', 'team', 'easy', 'A clear status update should include…', '["Only problems","Only successes","Progress + blockers + next steps","Nothing if late"]', 2, false, CURRENT_TIMESTAMP),
('biz_1', 'business', 'business', 'easy', '"Revenue" is best described as…', '["Profit after expenses","Total money earned from sales","Money in the bank only","Tax paid"]', 1, false, CURRENT_TIMESTAMP),
('biz_2', 'business', 'business', 'medium', 'A product''s "target audience" means…', '["All people","Only competitors","The group most likely to benefit and buy","Only investors"]', 2, false, CURRENT_TIMESTAMP),
('tech_1', 'tech', 'tech', 'easy', '"Git" is primarily used for…', '["Image editing","Version control","Video rendering","Database hosting"]', 1, false, CURRENT_TIMESTAMP),
('tech_2', 'tech', 'tech', 'easy', 'What does "API" stand for?', '["Application Programming Interface","Applied Program Integration","Advanced Protocol Internet","Automated Public Interaction"]', 0, false, CURRENT_TIMESTAMP),
('tech_3', 'tech', 'tech', 'easy', 'Which is a database?', '["PostgreSQL","Photoshop","Figma","Chrome"]', 0, false, CURRENT_TIMESTAMP),
('help_1', 'helping', 'helping', 'easy', 'Empathy in a helping profession means…', '["Agreeing with everything","Understanding feelings and perspective","Ignoring emotions","Giving advice quickly"]', 1, false, CURRENT_TIMESTAMP);

-- ══════════════════════════════════════════════
-- Careers (matching frontend CAREERS array)
-- ══════════════════════════════════════════════
INSERT INTO careers (id, name, description, difficulty, match_traits, stream_fit, skills, steps, resources, learning_hub, adaptive_tracks) VALUES
('fullstack', 'Full Stack Developer',
 'Build web and mobile applications end-to-end. Strong fit for logic and technology interest with Science/Commerce background.',
 'Intermediate',
 '["tech","logic","creative"]', '["science","commerce"]',
 '["Programming (Java/JavaScript)","Data Structures & Algorithms","React / Frontend","APIs & Databases","Problem Solving"]',
 '[{"title":"Master Logic & DSA","details":"Study Data Structures and Algorithms. Practice on LeetCode/HackerRank.","resource":"LeetCode","resourceUrl":"https://leetcode.com"},{"title":"Learn Core Language","details":"Deep dive into Java or JavaScript, OOP, and frameworks (Spring Boot / Node).","resource":"Baeldung / MDN","resourceUrl":"https://developer.mozilla.org"},{"title":"Frontend Mastery","details":"Build projects using React, HTML/CSS, and responsive design.","resource":"FreeCodeCamp","resourceUrl":"https://www.freecodecamp.org"},{"title":"Backend & Databases","details":"Learn REST APIs, SQL/NoSQL, and deployment basics.","resource":"Coursera","resourceUrl":"https://www.coursera.org"}]',
 '[{"name":"LeetCode","type":"Practice","url":"https://leetcode.com"},{"name":"FreeCodeCamp","type":"Course","url":"https://www.freecodecamp.org"},{"name":"MDN Web Docs","type":"Reference","url":"https://developer.mozilla.org"}]',
 '{"title":"Full Stack Learning Sprint","outcome":"Build and deploy one production-ready app with frontend, backend, and database.","weeklyPlan":["Week 1-2: JavaScript + DSA practice (1 hour daily)","Week 3-4: React fundamentals and reusable UI components","Week 5-6: Node.js APIs, auth, and SQL/NoSQL basics","Week 7-8: Deploy project and prepare portfolio case study"],"videos":[{"label":"Udemy: The Web Developer Bootcamp","url":"https://www.udemy.com/course/the-web-developer-bootcamp/"},{"label":"YouTube: Full Stack MERN Course","url":"https://www.youtube.com/watch?v=7CqJlxBYj-M"}]}',
 NULL),

('data-scientist', 'Data Scientist',
 'Turn data into insights using statistics and machine learning. Ideal for analytical minds and strong math background.',
 'Intermediate to Advanced',
 '["tech","analytical","logic"]', '["science","commerce"]',
 '["Statistics & Math","Python / R","Machine Learning","Data Visualization","SQL"]',
 '[{"title":"Strengthen Math & Stats","details":"Focus on probability, linear algebra, and statistics.","resource":"Khan Academy","resourceUrl":"https://www.khanacademy.org"},{"title":"Learn Python / R","details":"Get comfortable with data manipulation (pandas, numpy).","resource":"DataCamp","resourceUrl":"https://www.datacamp.com"},{"title":"Introduction to ML","details":"Study supervised/unsupervised learning and model evaluation.","resource":"Coursera ML","resourceUrl":"https://www.coursera.org"},{"title":"Portfolio Projects","details":"Build end-to-end projects with real datasets.","resource":"Kaggle","resourceUrl":"https://www.kaggle.com"}]',
 '[{"name":"Kaggle","type":"Practice","url":"https://www.kaggle.com"},{"name":"DataCamp","type":"Course","url":"https://www.datacamp.com"},{"name":"Coursera","type":"Course","url":"https://www.coursera.org"}]',
 '{"title":"Data Science Foundation Track","outcome":"Complete one end-to-end machine learning project with a dashboard.","weeklyPlan":["Week 1-2: Statistics + probability and Python basics","Week 3-4: pandas, numpy, and data cleaning workflow","Week 5-6: ML models, evaluation, and feature engineering","Week 7-8: Publish notebook + dashboard on Kaggle or GitHub"],"videos":[{"label":"Udemy: Python for Data Science and ML Bootcamp","url":"https://www.udemy.com/course/python-for-data-science-and-machine-learning-bootcamp/"},{"label":"YouTube: Data Science Full Course","url":"https://www.youtube.com/watch?v=-ETQ97mXXF0"}]}',
 NULL),

('ux-designer', 'UX / UI Designer',
 'Design user-friendly digital products. Great for creative and tech interest, any stream.',
 'Beginner to Intermediate',
 '["design","creative","tech"]', '["science","commerce","arts"]',
 '["User Research","Wireframing & Prototyping","Figma / Adobe XD","Visual Design","Usability Testing"]',
 '[{"title":"Learn Design Principles","details":"Typography, color theory, layout, and accessibility.","resource":"Interaction Design Foundation","resourceUrl":"https://www.interaction-design.org"},{"title":"Master Figma","details":"Create wireframes and high-fidelity prototypes.","resource":"Figma Learn","resourceUrl":"https://www.figma.com"},{"title":"Build a Portfolio","details":"3-5 case studies showing research to final design.","resource":"Behance","resourceUrl":"https://www.behance.net"}]',
 '[{"name":"Figma","type":"Tool","url":"https://www.figma.com"},{"name":"IDF","type":"Course","url":"https://www.interaction-design.org"},{"name":"Nielsen Norman Group","type":"Reference","url":"https://www.nngroup.com"}]',
 '{"title":"UX and Product Design Studio","outcome":"Ship 3 portfolio case studies from user research to high-fidelity prototype.","weeklyPlan":["Week 1-2: UX fundamentals, heuristics, and accessibility","Week 3-4: Figma components, design systems, and wireframes","Week 5-6: User testing and iteration loops","Week 7-8: Case-study writing and portfolio publishing"],"videos":[{"label":"Udemy: User Experience Design Essentials","url":"https://www.udemy.com/course/ui-ux-web-design-using-adobe-xd/"},{"label":"YouTube: Figma UI UX Crash Course","url":"https://www.youtube.com/watch?v=FTFaQWZBqQ8"}]}',
 NULL),

('product-manager', 'Product Manager',
 'Define what to build and why. Combines business sense, teamwork, and understanding of users and tech.',
 'Intermediate',
 '["business","team","tech"]', '["science","commerce","arts"]',
 '["Stakeholder Management","Prioritization","User Stories & Roadmaps","Data Basics","Agile/Scrum"]',
 '[{"title":"Understand Product Lifecycle","details":"Learn discovery, development, and launch phases.","resource":"Product School","resourceUrl":"https://productschool.com"},{"title":"Practice Prioritization","details":"Frameworks like RICE, MoSCoW, and OKRs.","resource":"Reforge","resourceUrl":"https://www.reforge.com"},{"title":"Build a Side Project","details":"Ship a small product end-to-end to show ownership.","resource":"Your own idea","resourceUrl":"#"}]',
 '[{"name":"Product School","type":"Course","url":"https://productschool.com"},{"name":"Lenny''s Newsletter","type":"Reading","url":"https://www.lennysnewsletter.com"}]',
 '{"title":"Product Management Execution Plan","outcome":"Build one product strategy doc, PRD, and launch plan for a real feature.","weeklyPlan":["Week 1-2: Product thinking, user interviews, and JTBD","Week 3-4: Prioritization frameworks and roadmap building","Week 5-6: Metrics, funnels, and experimentation","Week 7-8: PRD writing and stakeholder communication"],"videos":[{"label":"Udemy: Become a Product Manager","url":"https://www.udemy.com/course/become-a-product-manager-learn-the-skills-get-a-job/"},{"label":"YouTube: Product Management Course","url":"https://www.youtube.com/watch?v=yUOC-Y0f5ZQ"}]}',
 NULL),

('doctor', 'Medical Professional (Doctor)',
 'Diagnose and treat patients. Requires strong Science background and dedication to long education.',
 'Advanced',
 '["health","helping","analytical"]', '["science"]',
 '["Biology & Chemistry","Clinical Reasoning","Empathy & Communication","Continuous Learning"]',
 '[{"title":"NEET / AIIMS Preparation","details":"Strong focus on PCB and consistent practice.","resource":"Coaching / NCERT","resourceUrl":"#"},{"title":"MBBS & Specialization","details":"Medical school followed by PG in chosen specialty.","resource":"MCI-recognized colleges","resourceUrl":"#"}]',
 '[{"name":"NCERT Biology/Chemistry","type":"Study","url":"#"},{"name":"Marrow / Prepladder","type":"PG Prep","url":"#"}]',
 '{"title":"Medical Preparation Roadmap","outcome":"Build a NEET-ready study cycle with revision and mock analysis.","weeklyPlan":["Week 1-2: Biology high-yield topics and NCERT mapping","Week 3-4: Chemistry concept blocks + question drills","Week 5-6: Physics problem-solving routines","Week 7-8: Mock tests, weak-area revision, and notes compression"],"videos":[{"label":"Udemy: Human Anatomy and Physiology Basics","url":"https://www.udemy.com/course/human-anatomy-and-physiology/"},{"label":"YouTube: NEET Strategy and Biology Revision","url":"https://www.youtube.com/watch?v=nYQfL4L5YJQ"}]}',
 NULL),

('ca-cfa', 'Chartered Accountant / CFA',
 'Finance, auditing, and compliance. Suits Commerce stream and interest in numbers and business.',
 'Intermediate to Advanced',
 '["business","analytical","logic"]', '["commerce","science"]',
 '["Accounting","Taxation","Financial Analysis","Regulations","Excel & Tools"]',
 '[{"title":"Foundation (CA/CFA)","details":"Clear entrance and foundation exams.","resource":"ICAI / CFA Institute","resourceUrl":"https://www.icai.org"},{"title":"Intermediate & Articleship","details":"Advanced subjects and practical training.","resource":"Coaching + Firm","resourceUrl":"#"},{"title":"Final & Certification","details":"Final exams and certification.","resource":"ICAI","resourceUrl":"#"}]',
 '[{"name":"ICAI","type":"Official","url":"https://www.icai.org"},{"name":"CFA Institute","type":"Official","url":"https://www.cfainstitute.org"}]',
 '{"title":"Finance and Certification Track","outcome":"Develop a consistent prep system for CA/CFA exams and practical finance skills.","weeklyPlan":["Week 1-2: Accounting foundations and ratio analysis","Week 3-4: Corporate finance and valuation basics","Week 5-6: Audit, taxation, and compliance concepts","Week 7-8: Mock tests and formula revision sheets"],"videos":[{"label":"Udemy: The Complete Financial Analyst Course","url":"https://www.udemy.com/course/the-complete-financial-analyst-course/"},{"label":"YouTube: CFA Level 1 Intro Concepts","url":"https://www.youtube.com/watch?v=JxgmHe2NyeY"}]}',
 NULL);
