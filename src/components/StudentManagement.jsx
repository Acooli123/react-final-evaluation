import { useState } from "react";

function StudentManagement() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedCourse = course.trim();

    if (!trimmedName || !trimmedCourse) {
      setError("Please enter both name and course.");
      return;
    }

    if (editId !== null) {
      const duplicate = students.some(
        (s) => s.id !== editId && s.name.toLowerCase() === trimmedName.toLowerCase()
      );
      if (duplicate) {
        setError("A student with this name already exists.");
        return;
      }
      setStudents((prev) =>
        prev.map((s) =>
          s.id === editId ? { ...s, name: trimmedName, course: trimmedCourse } : s
        )
      );
      setEditId(null);
    } else {
      const duplicate = students.some(
        (s) => s.name.toLowerCase() === trimmedName.toLowerCase()
      );
      if (duplicate) {
        setError("A student with this name already exists.");
        return;
      }
      setStudents((prev) => [
        ...prev,
        { id: Date.now(), name: trimmedName, course: trimmedCourse },
      ]);
    }

    setName("");
    setCourse("");
    setError("");
  };

  const handleEdit = (student) => {
    setEditId(student.id);
    setName(student.name);
    setCourse(student.course);
    setError("");
  };

  const handleDelete = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    if (editId === id) {
      setEditId(null);
      setName("");
      setCourse("");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto" }}>
      <h1>Student Management</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginRight: "8px" }}
        />
        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          style={{ marginRight: "8px" }}
        />
        <button type="submit">{editId !== null ? "Update" : "Add"} Student</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <h2>Total Students: {students.length}</h2>

      {students.length === 0 ? (
        <p>No students added yet.</p>
      ) : (
        <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.course}</td>
                <td>
                  <button onClick={() => handleEdit(student)} style={{ marginRight: "8px" }}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(student.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentManagement;
