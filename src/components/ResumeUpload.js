import React, { useState } from "react";

function ResumeUpload() {
  const [file, setFile] = useState(null);

  return (
    <div style={{ marginTop: "30px", textAlign: "center" }}>
      <h3>Resume Upload</h3>
      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />
      {file && <p>Uploaded: {file.name}</p>}
    </div>
  );
}

export default ResumeUpload;
