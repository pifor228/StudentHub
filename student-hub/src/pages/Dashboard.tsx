import Counter from "../components/Counter"
import SuperCounter from "../components/SuperCounter"
import Todo from "../components/Todo"
import CourseCatalog from "../components/CourseCatalog"


function Dashboard() {
  return (
    <div className="dashboard">
        <h1>Добро пожаловать!</h1>
        <p>Вот информация о твоей учёбе</p>

        <div className="cards">
            <Counter step={1} title="Обычные быллы"/>
            <Counter step={5} title="Бонусные быллы"/>
            <SuperCounter step={10} title="Супер баллы"/>
            <Todo/>
            <CourseCatalog/>
        </div>
    </div>
  )
}

export default Dashboard