import Header from "./components/Header"
// import Dashboard from "./components/Dashboard"
import Sidebar from "./components/Sidebar"
import Dashboard from "./pages/Dashboard"
function App() {
  return (
    <div className="app">
      <Sidebar/>

      <main className="main">
          <Header/>
          <Dashboard/>
      </main>
    </div>
  )
}

export default App