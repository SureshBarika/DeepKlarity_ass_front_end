import React from "react";

function ResumeDetailsModal({ data, onClose }) {
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <button className="close" onClick={onClose}>X</button>
        <h2>{data.name}</h2>
        <p><b>Email:</b> {data.email}</p>
        <p><b>Phone:</b> {data.phone}</p>
        <p><b>Rating:</b> {data.resume_rating}</p>
        <h3>Core Skills</h3>
        <ul>{data.core_skills?.map((s, i) => <li key={i}>{s}</li>)}</ul>
        <h3>Improvement Areas</h3>
        <p>{data.improvement_areas}</p>
        <h3>Upskill Suggestions</h3>
        <p>{data.upskill_suggestions}</p>
      </div>
    </div>
  );
}

export default ResumeDetailsModal;
