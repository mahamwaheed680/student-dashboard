import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import Students from './pages/Students';
import Courses from './pages/Courses';
import Grades from './pages/Grades';
import Contact from './pages/Contact';

function App() {
  const students = [
    {
      id: 1,
      name: "Ali Ahmed",
      rollNo: "2023-CS-101",
      grade: "A",
      courses: ["Web Development", "Database", "Algorithms"],
      email: "ali.ahmed@university.edu.pk"
    },
    {
      id: 2,
      name: "Sara Khan",
      rollNo: "2023-CS-102",
      grade: "A+",
      courses: ["Mobile Apps", "AI", "Networking"],
      email: "sara.khan@university.edu.pk"
    },
    {
      id: 3,
      name: "Usman Malik",
      rollNo: "2023-CS-103",
      grade: "B+",
      courses: ["Software Engineering", "UI/UX", "Cloud Computing"],
      email: "usman.malik@university.edu.pk"
    }
  ];

  return (
    <Router>
      <div className="app">
        <Header />
        
        <main className="container my-5">
          <Routes>
            <Route path="/" element={<Home students={students} />} />
            <Route path="/students" element={<Students />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/grades" element={<Grades />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;