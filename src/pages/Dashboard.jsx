import { useEffect, useState } from "react";
import API from "../api/api";

function Dashboard() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    API.get("/api/courses")
      .then(res => setCourses(res.data));
  }, []);

  return (
    <div className="dashboard">

      <h1>My Learning 📘</h1>

      <div className="course-grid">
        {courses.map(c => (
          <div className="card" key={c._id}>
            <img src={c.thumbnail} />
            <h3>{c.title}</h3>

            {/* Progress */}
            <div className="progress-bar">
              <div className="progress-fill" style={{width: "40%"}}></div>
            </div>

            <p>40% Completed</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Dashboard;