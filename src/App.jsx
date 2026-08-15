import { useState } from "react";
import "./App.css";

function App() {
  const [student, setStudent] = useState({
    name: "",
    age: "",
    course: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setStudent({
      ...student,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!student.name || !student.age || !student.course) {
      setError("Please fill in all fields.");
      setSubmitted(false);
      return;
    }

    if (student.age < 5 || student.age > 100) {
      setError("Please enter a valid age.");
      setSubmitted(false);
      return;
    }

    setError("");
    setSubmitted(true);
  };

  return (
    <div className="container">

      <div className="form-card">

        <h1>🎓 Student Registration</h1>

        <p className="subtitle">
          Register a student by filling in the details below
        </p>

        <form onSubmit={handleSubmit}>

          {/* Name */}
          <div className="form-group">
            <label>Student Name</label>

            <input
              type="text"
              name="name"
              placeholder="Enter student name"
              value={student.name}
              onChange={handleChange}
            />
          </div>

          {/* Age */}
          <div className="form-group">
            <label>Age</label>

            <input
              type="number"
              name="age"
              placeholder="Enter age"
              value={student.age}
              onChange={handleChange}
            />
          </div>

          {/* Course */}
          <div className="form-group">
            <label>Course</label>

            <select
              name="course"
              value={student.course}
              onChange={handleChange}
            >
              <option value="">
                Select Course
              </option>

              <option value="BCA">
                BCA
              </option>

              <option value="BSc Computer Science">
                BSc Computer Science
              </option>

              <option value="BTech">
                BTech
              </option>

              <option value="MCA">
                MCA
              </option>

              <option value="MBA">
                MBA
              </option>
            </select>
          </div>

          <button type="submit">
            Register Student
          </button>

        </form>

        {/* Error Message */}
        {error && (
          <div className="error">
            ❌ {error}
          </div>
        )}

        {/* Submitted Data */}
        {submitted && (
          <div className="success">

            <h2>✅ Registration Successful</h2>

            <p>
              <strong>Name:</strong>{" "}
              {student.name}
            </p>

            <p>
              <strong>Age:</strong>{" "}
              {student.age}
            </p>

            <p>
              <strong>Course:</strong>{" "}
              {student.course}
            </p>

          </div>
        )}

      </div>

    </div>
  );
}

export default App;