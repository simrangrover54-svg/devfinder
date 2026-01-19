import React from "react";

function RecruiterSummary({ profile, repos }) {
  return (
    <div style={{ marginTop: "30px", textAlign: "center" }}>
      <h3>Recruiter Summary</h3>
      <p>This user has {repos.length} repositories.</p>
    </div>
  );
}

export default RecruiterSummary;
