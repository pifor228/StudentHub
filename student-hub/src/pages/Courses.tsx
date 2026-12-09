import { Link } from "react-router-dom"
import { courses } from "../data/courses"


function Courses() {
  return (
    <div>
        <h1>Наши Курсы</h1>

        {courses.map((course) => (
            <div key={course.id}>
                <h3>{course.name}</h3>
                <p>{course.price}</p>

                <Link to={`/courses/${course.id}`}>
                    Подробнее
                </Link>
            </div>
        ))}
    </div>
  )
}

export default Courses