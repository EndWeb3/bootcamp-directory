import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import initialStudents from "./data/students";
import "./App.css";

function App() {
  const [students] = useState(initialStudents);
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(query) ||
      student.course.toLowerCase().includes(query),
  );

  return (
    <div className="app">
      <Header
        title="CSEC Bootcamp Directory"
        subtitle="Meet the students of the CSEC Dev Bootcamp"
      />
      <main className="container">
        <SearchBar value={search} onChange={setSearch} />
        <p className="result-count">
          Showing {filteredStudents.length} of {students.length} students
        </p>
        <StudentList students={filteredStudents} />
      </main>
      <footer className="footer">Built with React by Nahom</footer>
    </div>
  );
}

export default App;
