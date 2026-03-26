import { useEffect, useState } from "react";
import API from "../api/api";

function Home() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/api/courses")
      .then(res => {
        console.log("API DATA:", res.data);

        // ✅ Ensure it's always an array
        if (Array.isArray(res.data)) {
          setCourses(res.data);
        } else if (Array.isArray(res.data.courses)) {
          setCourses(res.data.courses);
        } else {
          setCourses([]); // fallback
        }

        setLoading(false);
      })
      .catch(err => {
        console.error("API ERROR:", err);
        setCourses([]);
        setLoading(false);
      });
  }, []);

  // 🔄 Loading UI
  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading courses...</h2>;
  }

  return (
    <div>

      {/* HERO */}
      <div className="hero">
        <h1>Learn with MentorSowmya 🚀</h1>
        <p>Practical skills for real jobs</p>
      </div>

      {/* COURSES */}
      <div className="course-grid">

        {courses.length > 0 ? (
          courses.map(course => (
            <div className="card" key={course._id}>
              
              <div className="card-title">
                {course.title}
              </div>

              <div className="card-desc">
                {course.description}
              </div>

              <div className="card-footer">
                <span>₹{course.price}</span>
                <button className="btn">Enroll</button>
              </div>

            </div>
          ))
        ) : (
          <h3 style={{ textAlign: "center", width: "100%" }}>
            No courses available
          </h3>
        )}

      </div>

    </div>
  );
}

export default Home;