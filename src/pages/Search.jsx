import { useState } from "react";

function Search() {
  const [searchTerm, setSearchTerm] = useState("");

  const courses = [
    "HTML & CSS",
    "JavaScript",
    "React JS",
    "Python",
    "Generative AI",
    "Data Science",
  ];

  const filteredCourses = courses.filter((course) =>
    course.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-container search-page">
      <section className="page-header">
        <p className="small-title">SEARCH</p>
        <h1>Find Your Course</h1>
        <p>Search for the skills you want to learn.</p>
      </section>

      <div className="search-box">
        <span>🔍</span>

        <input
          type="text"
          placeholder="Search courses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="search-results">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course, index) => (
            <div className="search-result" key={index}>
              <div>
                <h3>{course}</h3>
                <p>Learn {course} with StudyHub.</p>
              </div>

              <button>View Course</button>
            </div>
          ))
        ) : (
          <p className="no-result">
            No courses found. Try another search.
          </p>
        )}
      </div>
    </div>
  );
}

export default Search;