import StudentCard from "./StudentCard";

function StudentList({ students }) {
  if (students.length === 0) {
    return <p className="empty">No students match your search.</p>;
  }

  return (
    <section className="student-list">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          name={student.name}
          email={student.email}
          course={student.course}
          id={student.id}
        />
      ))}
    </section>
  );
}

export default StudentList;
