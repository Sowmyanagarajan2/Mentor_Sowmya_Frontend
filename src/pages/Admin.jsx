import { useState } from "react";
import API from "../api/api";
import main from "../styles/main.css";
function Admin() {
  const [course, setCourse] = useState({
    title: "",
    description: "",
    price: ""
  });

  const [image, setImage] = useState(null);

  const handleSubmit = async () => {
    const formData = new FormData();

    Object.keys(course).forEach(key => {
      formData.append(key, course[key]);
    });

    formData.append("image", image);

    await API.post("/api/courses", formData);
    alert("Course Added 🚀");
  };

  return (
    <div className="admin-container">

      <h1 className="admin-title">Admin Dashboard</h1>

      <div className="admin-grid">

        {/* LEFT: FORM */}
        <div className="admin-form">
          <h2>Add Course</h2>

          <input placeholder="Title"
            onChange={e => setCourse({...course, title: e.target.value})} />

          <textarea placeholder="Description"
            onChange={e => setCourse({...course, description: e.target.value})} />

          <input placeholder="Price"
            onChange={e => setCourse({...course, price: e.target.value})} />

          <input type="file"
            onChange={e => setImage(e.target.files[0])} />

          <button onClick={handleSubmit}>Add Course</button>
        </div>

        {/* RIGHT: INFO */}
        <div className="admin-stats">
          <h2>Quick Stats</h2>
          <p>📚 Courses: --</p>
          <p>👨‍🎓 Students: --</p>
          <p>💰 Revenue: --</p>
        </div>

      </div>
    </div>
  );
}

export default Admin;