import React, { useEffect, useState } from "react";
import { listResumes, getResume } from "../../../frontend/src/api";
import ResumeDetailsModal from "./ResumeDetailsModal";

function HistoryTab() {
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    (async () => {
      const res = await listResumes();
      setRows(res.data);
    })();
  }, []);

  return (
    <div className="card">
      <table>
        <thead>
          <tr>
            <th>File</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Rating</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>{r.filename}</td>
              <td>{r.name}</td>
              <td>{r.email}</td>
              <td>{r.phone}</td>
              <td>{r.resume_rating}</td>
              <td>
                <button
                  className="btn-small"
                  onClick={async () => {
                    const detail = await getResume(r.id);
                    setSelected(detail.data);
                  }}
                >
                  Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selected && (
        <ResumeDetailsModal data={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}

export default HistoryTab;
