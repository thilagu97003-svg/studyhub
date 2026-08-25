import { Link } from "react-router-dom";

function Courses() {
  const courses = [
    {
      icon: "🌐",
      title: "HTML & CSS",
      level: "Beginner",
      description: "Learn how to create beautiful websites.",
    },
    {
      icon: "⚡",
      title: "JavaScript",
      level: "Intermediate",
      description: "Build interactive and dynamic web applications.",
    },
    {
      icon: "⚛️",
      title: "React JS",
      level: "Intermediate",
      description: "Create modern user interfaces using React.",
    },
    {
      icon: "🐍",
      title: "Python",
      level: "Beginner",
      description: "Learn Python programming from the basics.",
    },
    {
      icon: "🤖",
      title: "Generative AI",
      level: "Advanced",
      description: "Explore AI tools and generative AI concepts.",
    },
    {
      icon: "📊",
      title: "Data Science",
      level: "Intermediate",
      description: "Learn data analysis and visualization.",
    },
  ];

  return (
    <div className="page-container">
      <section className="page-header">
        <p className="small-title">STUDYHUB COURSES</p>
        <h1>Explore Our Courses</h1>
        <p>
          Choose a course and start building your skills today.
        </p>
      </section>

      <section className="course-grid all-courses">
        {courses.map((course, index) => (
          <div className="course-card" key={index}>
            <div className="course-icon">{course.icon}</div>

            <span className="level">{course.level}</span>

            <h3>{course.title}</h3>

            <p>{course.description}</p>

            <Link to="/register">Start Course →</Link>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Courses;