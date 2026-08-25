import { Link } from "react-router-dom";

function Home() {
  const courses = [
    {
      icon: "💻",
      title: "Web Development",
      description: "Learn HTML, CSS, JavaScript and React.",
    },
    {
      icon: "🐍",
      title: "Python Programming",
      description: "Build your programming skills with Python.",
    },
    {
      icon: "🤖",
      title: "Artificial Intelligence",
      description: "Explore AI, Machine Learning and GenAI.",
    },
  ];

  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <p className="small-title">WELCOME TO STUDYHUB</p>

          <h1>
            Learn Today.
            <br />
            <span>Build Your Future.</span>
          </h1>

          <p>
            Learn programming, technology and career-ready skills
            with simple and practical courses.
          </p>

          <div className="hero-buttons">
            <Link to="/courses" className="primary-btn">
              Explore Courses
            </Link>

            <Link to="/register" className="secondary-btn">
              Get Started
            </Link>
          </div>
        </div>

        <div className="hero-card">
          <div className="book-icon">📚</div>
          <h3>Start Learning</h3>
          <p>Improve your skills every day.</p>
        </div>
      </section>

      <section className="features">
        <div>
          <h3>🎓 Expert Learning</h3>
          <p>Easy-to-understand lessons.</p>
        </div>

        <div>
          <h3>🚀 Practical Skills</h3>
          <p>Learn through real projects.</p>
        </div>

        <div>
          <h3>🏆 Career Growth</h3>
          <p>Build skills for your future.</p>
        </div>
      </section>

      <section className="course-section">
        <div className="section-heading">
          <p className="small-title">POPULAR COURSES</p>
          <h2>Start Learning Something New</h2>
        </div>

        <div className="course-grid">
          {courses.map((course, index) => (
            <div className="course-card" key={index}>
              <div className="course-icon">{course.icon}</div>
              <h3>{course.title}</h3>
              <p>{course.description}</p>

              <Link to="/courses">Learn More →</Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;