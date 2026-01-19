import React from "react";

function ComparePanel({ list }) {
  return (
    <div style={{ marginTop: "40px", padding: "20px", borderTop: "1px solid #444" }}>
      <h3>Compare Users</h3>
      {list.map((user, index) => (
        <p key={index}>@{user.login}</p>
      ))}
    </div>
  );
}

export default ComparePanel;
