# 🌐 Personal Portfolio Website

Welcome to my personal portfolio! This project showcases my technical skills, educational background, internship experiences, projects, and professional interests through a responsive, full-stack web application.

## 👩‍💻 About Me

I am an Information Technology student passionate about Full Stack Development, Data Analytics, UI/UX Design, and problem-solving. I enjoy building practical applications, exploring new technologies, and continuously improving my technical skills.

## 🚀 Technologies Used

### Frontend
- **HTML5** – Website structure and content.
- **CSS3** – Styling, layouts, animations, and responsive design.
- **JavaScript** – Interactive elements, API integration, and dynamic content.

### Backend
- **Node.js** – Server-side development using the built-in HTTP module.
- **REST APIs** – Communication between frontend and backend.
- **PostgreSQL** – Database management and data storage.

### Database & Deployment
- **Neon** – Cloud-hosted PostgreSQL database.
- **Render** – Backend deployment and hosting.
- **Vercel** – Frontend deployment and hosting.
- **Git & GitHub** – Version control and source code management.

## 📌 Portfolio Sections

- **Home:** Introduction and professional profile.
- **Services:** Web Development, Data Analytics, Python Development, UI/UX Design, AI Solutions, and Database Management.
- **Skills:** Programming languages, web technologies, data analytics, databases, and development tools.
- **Education:** Academic qualifications and achievements.
- **Experience:** Internship experiences and practical work.
- **Projects:** Displays project information retrieved dynamically from the PostgreSQL database.
- **Contact:** Contact information and a functional contact form.

## ✨ Features

- Clean and modern dark-themed design.
- Responsive website layout.
- Smooth scrolling navigation.
- Active navigation link highlighting while scrolling.
- Interactive hover effects.
- Animated text introduction.
- Social media profile links.
- Dynamic project loading through REST API.
- Functional contact form connected to the backend.
- Contact messages stored in PostgreSQL.
- Cloud deployment with separate frontend, backend, and database services.

## 🏗️ Application Architecture

The application follows a simple three-layer architecture:

1. **Frontend:** HTML, CSS, and JavaScript display the portfolio and communicate with the backend.
2. **Backend:** Node.js handles API requests, retrieves project information, and processes contact form submissions.
3. **Database:** PostgreSQL stores project details and contact messages.

### Application Flow

```text
User
  |
  v
Frontend (HTML, CSS, JavaScript)
  |
  v
Node.js Backend (REST APIs)
  |
  v
PostgreSQL Database (Neon)
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/projects` | Retrieves all portfolio projects. |
| POST | `/api/contact` | Submits and stores contact messages. |

## ☁️ Deployment

The application is deployed using the following platforms:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | Neon PostgreSQL |
| Source Code | GitHub |

- **GitHub Repository:** [My-Portfolio](https://github.com/SathyashreeGunasekaran2007/My-Portfolio)
- **Backend API:** [View Projects API](https://my-portfolio-7kyb.onrender.com/api/projects)
- **Live Portfolio:** Add your Vercel deployment URL here.

## 📂 Project Structure

```text
My-Portfolio/
│
├── frontend/
│   ├── index.html
│   ├── portfolio.html
│   ├── style.css
│   └── Sathya profile.png
│
├── backend/
│   ├── server.js
│   ├── db.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
│
├── database/
│   └── portfolio.sql
│
├── .gitignore
└── README.md
```

## 💻 How to Run Locally

### 1. Clone the Repository

```bash
git clone https://github.com/SathyashreeGunasekaran2007/My-Portfolio.git
```

### 2. Navigate to the Project

```bash
cd My-Portfolio
```

### 3. Configure the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example` as a reference.

Configure your PostgreSQL database credentials:

```env
DB_HOST=your_database_host
DB_PORT=5432
DB_NAME=your_database_name
DB_USER=your_database_username
DB_PASSWORD=your_database_password
```

Never upload your `.env` file or database credentials to GitHub.

### 4. Start the Backend

```bash
node server.js
```

The backend runs locally at:

```text
http://localhost:3000
```

### 5. Run the Frontend

Open the `frontend` folder in VS Code and launch `index.html` using Live Server.

For local development, configure the frontend API URLs to point to your local backend.

## 📬 Connect With Me

- **LinkedIn:** [Sathyashree G](https://www.linkedin.com/in/sathyashree-g-033045336/)
- **GitHub:** [SathyashreeGunasekaran2007](https://github.com/SathyashreeGunasekaran2007)
- **LeetCode:** [SathyashreeSekar](https://leetcode.com/SathyashreeSekar/)

## 🎯 Future Improvements

- Add more projects and detailed project demonstrations.
- Improve accessibility and mobile responsiveness.
- Add email notifications for contact form submissions.
- Enhance project filtering and search functionality.
- Add analytics to understand portfolio visitors.

---

⭐ Thank you for visiting my portfolio repository!

**Designed and developed by Sathyashree G.**
