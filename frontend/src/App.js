import React, { useState } from "react";
import axios from "axios";

function App() {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("No file selected");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");

  // 📂 File select
  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setFileName(e.target.files[0].name);
      setMessage("");
      setResult(null);
    }
  };

  // 🚀 Upload
  const handleUpload = async () => {
    if (!file) {
      setMessage("⚠️ Please select a file first");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      setLoading(true);
      setMessage("⏳ Analyzing...");
      setResult(null);

      const res = await axios.post(
        "http://localhost:5000/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      setLoading(false);

      if (res.data.result) {
        setResult(res.data.result);
        setMessage(res.data.message);
      } else {
        setMessage("⚠️ " + res.data.message);
      }

    } catch (err) {
      console.error(err);
      setLoading(false);
      setMessage("❌ Upload failed (check backend / Ollama)");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(circle at top, #1e3a8a, #020617)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Poppins, sans-serif",
      color: "white",
      padding: "20px"
    }}>

      <div style={{
        background: "rgba(255,255,255,0.05)",
        padding: "40px",
        borderRadius: "20px",
        backdropFilter: "blur(20px)",
        textAlign: "center",
        width: "1000px"
      }}>

        <h1 style={{ fontSize: "42px" }}>
          AI Career Coach 🚀
        </h1>

        <p style={{ color: "#94a3b8" }}>
          Upload your resume for AI analysis (Ollama AI)
        </p>

        {/* FILE INPUT */}
        <input
          type="file"
          onChange={handleFileChange}
          style={{
            marginTop: "20px",
            padding: "10px",
            background: "#fff",
            borderRadius: "8px"
          }}
        />

        <p>{fileName}</p>

        {/* BUTTON */}
        <button
          onClick={handleUpload}
          disabled={loading}
          style={{
            marginTop: "20px",
            padding: "14px",
            width: "100%",
            borderRadius: "12px",
            border: "none",
            background: loading
              ? "#64748b"
              : "linear-gradient(135deg, #22c55e, #16a34a)",
            color: "white",
            fontWeight: "600",
            cursor: "pointer"
          }}
        >
          {loading ? "⏳ Analyzing..." : "Analyze Resume"}
        </button>

        {/* MESSAGE */}
        {message && (
          <p style={{ marginTop: "15px", color: "#facc15" }}>
            {message}
          </p>
        )}

        {/* RESULT */}
        {result && (
          <div style={{
            display: "flex",
            marginTop: "30px",
            gap: "25px",
            justifyContent: "space-between"
          }}>

            {/* LEFT CARD */}
            <div style={{
              flex: 1,
              padding: "25px",
              background: "rgba(255,255,255,0.08)",
              borderRadius: "18px",
              textAlign: "left"
            }}>
              <h3>📊 Score & Summary</h3>

              <p style={{
                fontSize: "22px",
                fontWeight: "bold"
              }}>
                🎯 Score: {result.score}
              </p>

              {/* Progress bar */}
              <div style={{
                height: "8px",
                background: "#334155",
                borderRadius: "10px",
                overflow: "hidden",
                margin: "10px 0"
              }}>
                <div style={{
                  width: `${result.score}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, #22c55e, #4ade80)"
                }} />
              </div>

              <p style={{ color: "#cbd5f5" }}>
                {result.summary}
              </p>

              <h4 style={{ marginTop: "15px" }}>🧠 Skills</h4>
              <div style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px"
              }}>
                {result.skills?.map((skill, i) => (
                  <span key={i} style={{
                    background: "linear-gradient(135deg, #22c55e, #16a34a)",
                    padding: "6px 14px",
                    borderRadius: "20px",
                    fontSize: "12px"
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* RIGHT CARD */}
            <div style={{
              flex: 1,
              padding: "25px",
              background: "rgba(255,255,255,0.06)",
              borderRadius: "18px",
              textAlign: "left"
            }}>
              <h3>🚀 Improvements</h3>

              <h4>❗ Missing Skills</h4>
              <div style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginBottom: "10px"
              }}>
                {result.missingSkills?.map((skill, i) => (
                  <span key={i} style={{
                    background: "linear-gradient(135deg, #ef4444, #dc2626)",
                    padding: "6px 14px",
                    borderRadius: "20px",
                    fontSize: "12px"
                  }}>
                    {skill}
                  </span>
                ))}
              </div>

              <h4>💡 Suggestions</h4>
              <ul style={{
                paddingLeft: "18px",
                color: "#cbd5f5"
              }}>
                {result.suggestions?.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default App;