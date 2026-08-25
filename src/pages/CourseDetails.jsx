import { useParams } from "react-router-dom";
function CourseDetails() {

  const { id } = useParams();

  const courses = {
    1: {
      name: "Python Full Stack",
      duration: "6 Months",
      technology: "Python, Django, React",
    },

    2: {
      name: "React Development",
      duration: "3 Months",
      technology: "React, JavaScript, Tailwind CSS",
    },

    3: {
      name: "Django Development",
      duration: "3 Months",
      technology: "Python, Django, SQLite",
    },
  };

  const course = courses[id];

  if (!course) {
    return (
      <h1 className="text-center text-3xl mt-10">        Course Not Found
      </h1>    );
  }

  return (
    <div className="max-w-4xl mx-auto p-8"><h1 className="text-4xl font-bold">        {course.name}
      </h1><div className="bg-gray-100 p-6 rounded-xl mt-8"><p className="text-xl">          Duration: {course.duration}
        </p><p className="text-xl mt-3">          Technologies: {course.technology}
        </p></div></div>  );
}
export default CourseDetails;