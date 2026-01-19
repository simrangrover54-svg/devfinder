export default function ProfileCard({ profile }) {
  return (
    <div className="profile-card">
      <img src={profile.avatar_url} alt="avatar" className="avatar" />
      <h2>@{profile.login}</h2>
      <p>Followers: {profile.followers}</p>
      <p>Following: {profile.following}</p>
      <p>Public Repos: {profile.public_repos}</p>
      <a href={profile.html_url} target="_blank" rel="noreferrer">
        View GitHub →
      </a>
    </div>
  );
}

