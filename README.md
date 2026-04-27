# Career Compass 🧭

Career Compass is an intelligent career guidance and analytics platform. The application is built with a modern split architecture, featuring a high-performance **React frontend** and a robust, secure **Spring Boot backend**. It provides real-time career recommendations, skill assessments, and comprehensive admin analytics.

## 🛠️ Technology Stack

### Frontend Architecture
The frontend is designed for speed, interactivity, and a premium user experience.

- **React 19**: The core library for building the user interface, utilizing the latest concurrent rendering features.
- **Vite**: A lightning-fast frontend build tool and development server that provides near-instant hot module replacement (HMR).
- **Tailwind CSS v4**: A utility-first CSS framework used for styling the application, enabling rapid UI development with a custom design system.
- **Framer Motion**: An animation library for React used to create smooth, physics-based micro-interactions and page transitions, ensuring the application feels dynamic and alive.
- **React Router DOM**: Handles client-side routing, enabling seamless navigation between the student dashboard, assessments, and admin panels without page reloads.
- **Axios**: A promise-based HTTP client used to interface with the Spring Boot REST API, configured with custom interceptors to automatically handle JWT authentication tokens.
- **Lucide React**: Provides clean, modern SVG icons used throughout the interface.

### Backend Architecture
The backend is built for scalability, strict security, and complex data processing.

- **Java 17**: The core programming language, utilizing modern features like records and enhanced switch statements.
- **Spring Boot 3.4**: The primary framework that orchestrates the backend, providing auto-configuration, embedded Tomcat, and rapid REST API development.
- **Spring Security**: Secures all API endpoints. It is configured as a stateless application enforcing role-based access control (Admin, Teacher, Student).
- **JSON Web Tokens (JJWT)**: Handles stateless user authentication. The backend generates signed JWTs upon login, which the frontend securely stores and transmits via the `Authorization: Bearer <token>` header.
- **Spring Data JPA & Hibernate**: The persistence layer that maps Java Objects to Database tables. It handles complex queries, transactions, and entity relationships.
- **PostgreSQL**: The robust, open-source relational database used for production data storage. It is specifically utilized for its powerful `JSON`/`TEXT` column support to store nested roadmap tracks and test domain scoring flexibly.
- **H2 Database**: An in-memory database used exclusively in the `dev` profile to ensure rapid local development and automated testing without requiring a dedicated database instance.
- **Lombok**: A Java library used at compile-time to automatically generate boilerplate code like getters, setters, and builders, keeping the entity and DTO classes incredibly clean.
- **Maven**: The dependency management and build automation tool used to compile the Java application into a deployable JAR file.

## 🚀 Key Features

*   **Algorithmic Career Matching**: The `RecommendationService` evaluates a student's profile (grade, stream, interests) combined with their historical quiz aptitude signals to compute precise career match percentages dynamically.
*   **Secure Test Generation**: The `TestService` deterministically shuffles and generates test questions from the backend, intentionally hiding the correct answer indices from the client-side payload to prevent cheating.
*   **Flexible Data Storage**: Leveraging JPA `TEXT` columns to store JSON payloads allows the platform to save highly dynamic, deeply nested data (like multi-week learning roadmaps or granular trait-based score arrays) without creating convoluted database schemas.
*   **Role-Based Dashboards**: The API securely returns different payloads and dashboard snapshots depending on whether the authenticated user is a `STUDENT`, `TEACHER`, or `ADMIN`.

## ⚙️ How to Run Locally

### 1. Start the Backend
Ensure you have **Java 17** installed. The project includes a dedicated wrapper (`run_mvn.cmd`) configured to compile and run the backend smoothly.

```bash
cd backend
# Runs the application using the local H2 in-memory database
.\run_mvn.cmd spring-boot:run
```
*The backend will start on `http://localhost:8080`.*

### 2. Start the Frontend
Ensure you have **Node.js** installed.

```bash
# In the root directory
npm install
npm run dev
```
*The frontend will start on `http://localhost:5173`. It is configured via `.env.development` to route API requests directly to the Spring Boot server.*

## 🔒 Default Accounts

The backend `DataSeeder` automatically generates the following accounts upon startup for testing:

- **Admin Account**: `admin@school.com` | Password: `admin123`
- **Teacher Account**: `teacher@school.com` | Password: `teacher123`
