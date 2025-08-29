import React from 'react';
import { Link } from 'react-router-dom';

function StudentList({ students, deleteStudent }) {
  return (
    <div>
      <h2>🎓 Students</h2>
      <Link to="/students/add">➕ Add Student</Link>
      <ul>
        {students.map((s, i) => (
          <li key={i}>
            {s.name} ({s.class})
            <Link to={`/students/edit/${i}`}> ✏️</Link>
            <button onClick={() => deleteStudent(i)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;
