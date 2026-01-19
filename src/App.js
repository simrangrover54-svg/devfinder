import { useState } from "react";
import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import RepoCard from "./components/RepoCard";
import { fetchUser, fetchRepos } from "./services/githubService";
import "./App.css";

function App() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);

  // === Computed Dashboard Stats ===
  const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
  const totalForks = repos.reduce((sum, r) => sum + (r.forks || 0), 0);

  const languagesUsed = {};
  repos.forEach((r) => {
    if (r.language) {
      languagesUsed[r.language] = (languagesUsed[r.language] || 0) + 1;
    }
  });

  const handleSearch = async (username) => {
    try {
      const userData = await fetchUser(username);
      const repoData = await fetchRepos(username);
      setProfile(userData);
      setRepos(repoData);
    } catch (err) {
      console.error(err);
      alert("User not found");
    }
  };

  const handleHome = () => {
    setProfile(null);
    setRepos([]);
  };

  return (
    <div className="app">

      {/* Home button only when profile exists */}
      {profile && (
        <button className="home-btn" onClick={handleHome}>
          Home
        </button>
      )}

      {/* HERO SECTION (shown only when no profile) */}
      {!profile && (
        <div className="hero-wrapper">
          <div className="neon-top-border"></div>

          <div className="hero-outline">
            <div className="glass-card">
              <h1 className="neon-title">GitHub Portfolio Analyzer</h1>
              <p className="hero-subtext">
                Analyze GitHub Profiles Like a Tech Recruiter
              </p>
            </div>
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      )}

      {/* DASHBOARD SECTION (shown only when profile exists) */}
      {profile && (
        <div className="results-section">
          <ProfileCard profile={profile} />

          <div className="dashboard-grid">
            <div className="dash-card">
              <p>Total Repositories</p>
              <h3>{repos.length}</h3>
            </div>
            <div className="dash-card">
              <p>Total Stars</p>
              <h3>{totalStars}</h3>
            </div>
            <div className="dash-card">
              <p>Total Forks</p>
              <h3>{totalForks}</h3>
            </div>
            <div className="dash-card">
              <p>Languages Used</p>
              <h3>
                {Object.keys(languagesUsed).length > 0
                  ? Object.keys(languagesUsed).join(", ")
                  : "None"}
              </h3>
            </div>
          </div>

          <h2 className="section-title">Repositories</h2>
          <div className="repo-grid">
            {repos.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
