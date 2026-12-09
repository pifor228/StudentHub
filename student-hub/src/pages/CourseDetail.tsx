import { useParams } from "react-router-dom";
import { courses } from "../data/courses";



function CourseDetail() {
    const { id } = useParams<{id:string}>();

    const course = courses.find(
        (item) => item.id === Number(id)
    );

    if (!course) {
        return <h1>404 - Курс не найден</h1>
    }

  return (
    <div>
        <h1>{course.id}</h1>
        <p>{course.description}</p>
        <h3>{course.price}</h3>
    </div>
  )
}

export default CourseDetail