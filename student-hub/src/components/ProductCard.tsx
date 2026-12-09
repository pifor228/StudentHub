import type { Course } from "../data/courses";

type ProductCartProps = {
    course: Course;
    onAdd: (course: Course) => void;
}

function ProductCart( {course, onAdd}: ProductCartProps) {
    return (
        <div className="card">
            <h3>{course.name}</h3>

            <p>{course.description}</p>

            <h2>{course.price}</h2>

            <button onClick={() => onAdd(course)}>
                в корзину
            </button>
        </div>
    )
}
export default ProductCart;