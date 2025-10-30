import React from "react";
import "./StudentCard.css";
import { Link } from "react-router-dom";
import axios from "axios";

const StudentCard = ({ student, refresh }) => {
  const baseUrl = "http://localhost:8080/api/students";

  const handleDelete = async (id) => {

    try {
      const response = await axios.delete(`${baseUrl}/${id}`);
      if (response.status === 204) {
        console.log("Deleted successfully");
        refresh(); // Refresh student list after delete
      }
    } catch (err) {
      console.error("Error deleting student:", err.response?.data || err.message);
    }
  };

  return (
    <div className="student-card">
      <h3>{student.name}</h3>
      <p>Age: {student.age}</p>
      <p>Grade: {student.grade}</p>
      <div className="actions">
        <Link to={`/students/${student.id}/edit`} className="edit-btn">
          Edit
        </Link>
        <button
          onClick={() => handleDelete(student.id)}
          className="delete-btn"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default StudentCard;
