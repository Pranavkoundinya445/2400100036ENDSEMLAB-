import React from "react";
import CourseList from "./CourseList";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>Course List (Drag to Reorder)</h1>
      <CourseList />
    </div>
  );
}

export default App;