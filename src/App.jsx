import Quiz from './Components/Quiz';
import Itinery from './Components/Itinery';
import About from './Components/About';
import Form from './Components/Form';
import { useNavigate, Route, Routes } from "react-router-dom";
import './App.css';


function NavButton({ to, label }) {
  const navigate = useNavigate();

  return (
    <button onClick={() => navigate(to)} className="btn btn-secondary m-2">
      {label}
    </button>
  );
}

function Home() {
  return (
    <div className="container bg-info text-center mt-5">
      <h2 className=''>Welcome to my Quiz App</h2>
      <p>Tap a button to visit a page</p>
      <NavButton to="/quiz" label="Go to Quiz" />
      <NavButton to="/form" label="Go to Form" />
      <NavButton to="/itinery" label="Go to Itinery" />
      <NavButton to="/about" label="Go to About" />
    </div>
  );
}

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/itinery" element={<Itinery />} />
        <Route path="/form" element={<Form />} />
        <Route path="/about" element={<About />} />
        <Route path="/quiz" element={<Quiz />} />
      </Routes>
    </>
  );
}

export default App;