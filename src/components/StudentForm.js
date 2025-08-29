import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function StudentForm({ students, setStudents }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditing = id !== undefined;
  const [student, setStudent] = useState({ name: '', class: '' });

  useEffect(() => {
    if (isEditing) setStudent(students[id]);
  }, [id, isEditing, students]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (isEditing) {
      const updated = [...students];
      updated[id] = student;
      setStudents(updated);
    } else {
      setStudents([...students, student]);
    }
    navigate('/students');
  };

  return (
    <div>
      <h2>{isEditing ? '✏️ Edit Student' : '➕ Add Student'}</h2>
      <input name="name" placeholder="Name" value={student.name} onChange={handleChange} />
      <input name="class" placeholder="Class" value={student.class} onChange={handleChange} />
      <button onClick={handleSubmit}>{isEditing ? 'Update' : 'Add'}</button>
    </div>
  );
}

export default StudentForm;
