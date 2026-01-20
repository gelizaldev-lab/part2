import { Course } from "./components/courses/Course";
import { FindCountries } from "./components/countries/FindCountries";
import { Footer } from "./components/Footer";
import { Notes } from "./components/notes/Notes";
import { PhoneBook } from "./components/phoneBook/PhoneBook";
import "./index.css";

function App() {
  const courses = [
    {
      name: "Half Stack application development",
      id: 1,
      parts: [
        {
          name: "Fundamentals of React",
          exercises: 10,
          id: 1,
        },
        {
          name: "Using props to pass data",
          exercises: 7,
          id: 2,
        },
        {
          name: "State of a component",
          exercises: 14,
          id: 3,
        },
        {
          name: "Redux",
          exercises: 11,
          id: 4,
        },
      ],
    },
    {
      name: "Node.js",
      id: 2,
      parts: [
        {
          name: "Routing",
          exercises: 3,
          id: 1,
        },
        {
          name: "Middlewares",
          exercises: 7,
          id: 2,
        },
      ],
    },
  ];
  // console.log({courses});

  return (
    <>
      <h2>Courses</h2>
      {courses.map((course) => (
        <Course key={course.id} course={course} />
      ))}
      <p>
        ----------------------------------------------------------------------------------------
      </p>
      <Notes />
      <p>
        ----------------------------------------------------------------------------------------
      </p>
      <PhoneBook />
      <p>
        ----------------------------------------------------------------------------------------
      </p>
      <FindCountries />
      <Footer />
    </>
  );
}

export default App;
