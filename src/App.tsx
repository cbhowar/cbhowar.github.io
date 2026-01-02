import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Education from "./pages/Education"
import Projects from './pages/Projects'
import Experience from './pages/Experience'
import Layout from './components/Layout'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/education" element={<Education />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/experience" element={<Experience />} />
      </Routes>
    </Layout>
  )
}

export default App
