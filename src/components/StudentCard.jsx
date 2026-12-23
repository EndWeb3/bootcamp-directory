function StudentCard({ name, email, course, id }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="student-card">
      <div className="avatar" aria-hidden="true">
        {initials}
      </div>
      <h2>{name}</h2>
      <span className="course">{course}</span>
      <p className="email">
        <a href={`mailto:${email}`}>{email}</a>
      </p>
      <p className="student-id">ID: {id}</p>
    </article>
  );
}

export default StudentCard;
