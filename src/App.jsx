import React, { useState } from "react";
import UploadTab from "./components/UploadTab";
import HistoryTab from "./components/HistoryTab";

function App() {
  const [activeTab, setActiveTab] = useState("upload");

  return (
    <div className="container">
      <h1 className="title">Resume Analyzer</h1>
      <div className="tabs">
        <button
          className={activeTab === "upload" ? "tab active" : "tab"}
          onClick={() => setActiveTab("upload")}
        >
          Upload Resume
        </button>
        <button
          className={activeTab === "history" ? "tab active" : "tab"}
          onClick={() => setActiveTab("history")}
        >
          History
        </button>
      </div>

      {activeTab === "upload" ? <UploadTab /> : <HistoryTab />}
    </div>
  );
}

export default App;
