import { useState } from "react";
import { courses, type Course } from "../data/courses";
import ProductCart from "./ProductCard";


function CourseCatalog() {
    const [cart, setCart] = useState<Course[]>([]);
    function addToCart(course: Course) {
        setCart((prev) =>
            prev.some((item) => item.id === course.id)
                ? prev
                : [...prev, course]
        );
    }

    function clearCart() {
        setCart([]);
    }


    const totalPrice = cart.reduce(
        (sum, course) => sum + course.price,
        0
    );
  return (
    <div className="course-catalog">
        <h2>Каталог курсов</h2>
        

        <div className="cart">
            <h3>Корзина</h3>
            <p>Количевство курсов: {cart.length}</p>
            <p>общая сумма: {totalPrice} тг</p>
            {cart.length === 0 && <p>Корзина пуста</p>}

            <button onClick={clearCart}>
                Очистить корзину
            </button>
        </div>

        <div className="course-grid">
            {courses.map((course) => (
            <ProductCart
                key={course.id}
                course={course}
                onAdd={addToCart}
            />
        ))}
        </div>
    </div>
  )
}

export default CourseCatalog