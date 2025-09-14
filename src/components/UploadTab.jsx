import React, { useState } from "react";
import { uploadResume } from "../../../frontend/src/api";

function UploadTab() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a resume file");
    setLoading(true);
    try {
      const res = await uploadResume(file);
      setResult(res.data);
    } catch (err) {
      alert("Upload failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <form onSubmit={handleUpload}>
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button type="submit" className="btn">Upload & Analyze</button>
      </form>

      {loading && <p>Analyzing...</p>}

      {result && (
        <div className="result">
          <h2>{result.name || "Unnamed"}</h2>
          <p><b>Email:</b> {result.email}</p>
          <p><b>Phone:</b> {result.phone}</p>
          <p><b>Rating:</b> {result.resume_rating}</p>
          <h3>Core Skills</h3>
          <ul>{result.core_skills?.map((s, i) => <li key={i}>{s}</li>)}</ul>
          <h3>Improvement Areas</h3>
          <p>{result.improvement_areas}</p>
          <h3>Upskill Suggestions</h3>
          <p>{result.upskill_suggestions}</p>
        </div>
      )}
    </div>
  );
}

export default UploadTab;
