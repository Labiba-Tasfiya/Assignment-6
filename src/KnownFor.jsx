// src/KnownFor.jsx
function KnownFor({ title, releaseDate, overview }) {
  return (
    <div>
      <p>{title}</p>
      <p>Release Date: {releaseDate}</p>
      <p>{overview}</p>
    </div>
  );
}

export default KnownFor;
