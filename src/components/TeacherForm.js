import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function TeacherForm({ teachers, setTeachers }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditing = id !== undefined;
  const [teacher, setTeacher] = useState({ name: '', subject: '' });

  useEffect(() => {
    if (isEditing) setTeacher(teachers[id]);
  }, [id, isEditing, teachers]);

  const handleChange = (e) => {
    setTeacher({ ...teacher, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (isEditing) {
      const updated = [...teachers];
      updated[id] = teacher;
      setTeachers(updated);
    } else {
      setTeachers([...teachers, teacher]);
    }
    navigate('/teachers');
  };

  return (
    <div>
      <h2>{isEditing ? '✏️ Edit Teacher' : '➕ Add Teacher'}</h2>
      <input name="name" placeholder="Name" value={teacher.name} onChange={handleChange} />
      <input name="subject" placeholder="Subject" value={teacher.subject} onChange={handleChange} />
      <button onClick={handleSubmit}>{isEditing ? 'Update' : 'Add'}</button>
    </div>
  );
}

export default TeacherForm;
