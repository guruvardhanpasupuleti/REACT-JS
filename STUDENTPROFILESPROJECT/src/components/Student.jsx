import React from "react";
import "./Student.css";
const Student = (prop) => {
  return (
    <div className="card">
      <h3>{prop.name}</h3>
      <span className="edu-badge">{prop.edu}</span>
      <p>
        <strong>Age:</strong> {prop.age}
      </p>
      <p>
        <strong>Mobile:</strong> {prop.mobileno}
      </p>
    </div>
  );
};

export default Student;
