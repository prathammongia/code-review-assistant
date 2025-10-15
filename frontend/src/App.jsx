import { useState } from "react";
import axios from "axios";

function App() {
  const [files, setFiles] = useState(null);
  const [reports, setReports] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!files) return alert("Pick files first");
    setLoading(true);
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) formData.append("files", files[i]);
    try {
      const res = await axios.post("http://127.0.0.1:4000/api/review", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setReports(res.data.reports);
    } catch (err) {
      console.error(err);
      alert("Upload failed. See console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24, fontFamily: 'system-ui, sans-serif' }}>
      <h1>Code Review Assistant — Demo</h1>
      <form onSubmit={handleUpload}>
        <input type="file" multiple onChange={(e) => setFiles(e.target.files)} />
        <button type="submit" disabled={loading} style={{ marginLeft: 8 }}>
          {loading ? "Uploading..." : "Upload & Review"}
        </button>
      </form>

      <div style={{ marginTop: 20 }}>
        {!reports && <p>No reports yet — upload a file.</p>}
        {reports && reports.map((r) => (
          <div key={r.reportId} style={{ border: "1px solid #eee", padding: 12, marginBottom: 10 }}>
            <strong>Report — Score: {r.summary.score}</strong>
            <p>{r.summary.short}</p>
            {r.findings.map(f => (
              <div key={f.id} style={{ marginTop: 8 }}>
                <b>{f.title}</b> <em>({f.severity})</em>
                <div>{f.description}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
