import Sidebar from './components/Sidebar';
// import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import Contacts from './pages/Contact';
import CourseDetail from './pages/CourseDetail';
import NotFound from './pages/NotFound';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <div>
          <header>
            <h2>Student Hub</h2>
            <nav>
              <Link to="/">Главная</Link>
              <Link to="/courses">Курсы</Link>
              <Link to="/contacts">Контакты</Link>
            </nav>
          </header>
        </div>

        <Sidebar />

        <main className="main">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;