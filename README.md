# TaskFlow — Smart Task Manager with Priority Scoring

TaskFlow is a production-ready, interview-grade MERN Stack application featuring dynamic task priority scoring, robust validations, a responsive glassmorphic UI, and a statistics dashboard powered by MongoDB aggregation pipelines.

---

## 🌟 Key Features

1. **Dynamic Priority Scoring**: Priority scores are computed dynamically in real-time on the server (never stored in the database) using the formula:
   $$priorityScore = (importance \times 10) + \frac{100}{\max(daysUntilDue, 1)}$$
   *Completed tasks automatically default to a score of 0.00.*
2. **Glassmorphic Dark UI**: Premium, high-fidelity responsive design with modern HSL color tokens, micro-animations, and visual highlights for high-priority tasks (priority score $\ge 50$).
3. **Advanced Stats Dashboard**: Top-level dashboard displaying Total Tasks, Pending, Completed, Overdue Tasks, and Average Importance computed directly in MongoDB using a single aggregation `$facet` pipeline.
4. **Interactive Filters**: Dynamic filtering by completion status (All, Pending, Completed) and minimum importance level (1 to 5) that query the database and update the UI instantly without page reload.
5. **Secure Operations**: Input validation on title length, importance range, and future due dates during task creation, coupled with a custom UI confirmation modal for safe deletions.

---

## 📁 Folder Structure

```
TaskFlow/
├── backend/
│   ├── config/          # Database configuration (db.js)
│   ├── controllers/     # Controller logic (taskController.js)
│   ├── middleware/      # Global error handler (errorHandler.js)
│   ├── models/          # Mongoose Task Schema (Task.js)
│   ├── routes/          # Express route declarations (taskRoutes.js)
│   ├── utils/           # Priority scoring calculator (priority.js)
│   ├── .env             # Environment variables (git ignored)
│   ├── .gitignore
│   ├── package.json
│   └── server.js        # App entry point
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/  # Reusable UI elements (Form, Card, Stats, Filters, Loader)
    │   ├── services/    # Axios API requests (api.js)
    │   ├── styles/      # Premium styles (App.css)
    │   ├── App.jsx      # Main Application logic
    │   ├── main.jsx
    │   └── index.css
    ├── .env             # Vite environment variables (git ignored)
    ├── .gitignore
    ├── index.html       # Entry HTML with SEO keywords & title
    ├── package.json
    └── vite.config.js
```

---

## 💻 Tech Stack

- **Frontend**: React.js, Axios, Vanilla CSS, Vite
- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose

---

## 🛠️ Local Installation & Setup

### Prerequisites
- Node.js installed on your machine.
- MongoDB service running locally on port `27017` (or access to MongoDB Atlas).

### Step 1: Clone the repository and navigate to folder
```bash
cd TaskFlow
```

### Step 2: Configure & Start Backend
1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend/` directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/taskflow
   NODE_ENV=development
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### Step 3: Configure & Start Frontend
1. Open a new terminal window and navigate to the `frontend/` directory:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `frontend/` directory:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/bfhl/tasks
   ```
4. Start the Vite React development server:
   ```bash
   npm run dev
   ```

---

## 🌐 Public Deployment Steps

To host the application live on public servers, follow these steps:

### 1. Database (MongoDB Atlas)
1. Log in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free Shared Cluster.
2. In the Database Access tab, create a new Database User (e.g. `taskflow_user`) with read/write access and note the password.
3. In Network Access, allow access from anywhere (`0.0.0.0/0`) to support public deployment.
4. Click **Connect** → **Drivers** and copy the connection string. Replace `<db_password>` with your database user password.

### 2. Backend Deployment (Render or Railway)
#### On Render:
1. Create a free account on [Render](https://render.com/).
2. Create a new **Web Service** and connect it to your GitHub Repository.
3. Set the following details:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
4. Add the following **Environment Variables**:
   - `MONGO_URI`: *Your MongoDB Atlas connection string*
   - `PORT`: `10000` (or leave empty; Render assigns one automatically)
   - `NODE_ENV`: `production`
5. Click **Deploy Web Service** and copy the generated public URL (e.g., `https://taskflow-api.onrender.com`).

### 3. Frontend Deployment (Vercel or Netlify)
#### On Vercel:
1. Log in to [Vercel](https://vercel.com/).
2. Click **Add New** → **Project** and import your Git Repository.
3. Configure the deployment settings:
   - **Project Name**: `taskflow-client`
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
4. In **Environment Variables**, add:
   - `VITE_API_BASE_URL`: *Your deployed backend URL* + `/bfhl/tasks` (e.g., `https://taskflow-api.onrender.com/bfhl/tasks`)
5. Click **Deploy**. Vercel will build the production bundle and provide a live URL!

---

## 🚀 Push to GitHub Instructions

To push the codebase to your GitHub account:

1. Initialize git and check files:
   ```bash
   cd TaskFlow
   git init
   ```
2. Stage all files:
   ```bash
   git add .
   ```
3. Commit changes:
   ```bash
   git commit -m "feat: Implement TaskFlow backend, frontend, stats, and dynamic priority scoring"
   ```
4. Create a repository on GitHub (keep it public).
5. Link your local repo to GitHub and push:
   ```bash
   git branch -M main
   git remote add origin <YOUR_GITHUB_REPO_URL>
   git push -u origin main
   ```
