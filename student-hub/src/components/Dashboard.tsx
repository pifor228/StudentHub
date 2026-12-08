function Dashboard() {
  return (
    <div className="dashbord">
        <h1>Добро пожаловать!</h1>
        <p>Вот информация о твоей учёбе.</p>

        <div className="cards">
            <div className="card">
                <h2>Мои быллы</h2>
                <h2>0</h2>
            </div>

            <div className="card">
                <h2>Мои задачи</h2>
                <h2>0</h2>
            </div>

            <div className="card">
                <h2>Мои курсы</h2>
                <h2>0</h2>
            </div>

            <div className="card">
                <h2>Выполнено заданий</h2>
                <h2>0</h2>
            </div>
        </div>
    </div>
  )
}

export default Dashboard