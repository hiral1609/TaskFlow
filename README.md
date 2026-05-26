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

## 💻 Tech Stack

- **Frontend**: React.js, Axios, Vanilla CSS, Vite
- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose

