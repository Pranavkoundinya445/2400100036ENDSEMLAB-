import React, { useState } from "react";

const initialCourses = [
  "Introduction to Programming",
  "Data Structures",
  "Databases",
  "Web Development",
  "Machine Learning",
];

function CourseList() {
  const [courses, setCourses] = useState(initialCourses);
  const [dragIndex, setDragIndex] = useState(null);

  const handleDragStart = (index) => {
    setDragIndex(index);
  };

  const handleDragOver = (event) => {
    event.preventDefault(); // allow drop
  };

  const handleDrop = (index) => {
    if (dragIndex === null || dragIndex === index) return;

    const updated = [...courses];
    const [movedItem] = updated.splice(dragIndex, 1);
    updated.splice(index, 0, movedItem);

    setCourses(updated);
    setDragIndex(null);
  };

  return (
    <div>
      <ul className="course-list">
        {courses.map((course, index) => (
          <li
            key={course}
            className="course-item"
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(index)}
          >
            {index + 1}. {course}
          </li>
        ))}
      </ul>

      <h2>Current Order:</h2>
      <ol>
        {courses.map((course) => (
          <li key={course}>{course}</li>
        ))}
      </ol>
    </div>
  );
}

export default CourseList;