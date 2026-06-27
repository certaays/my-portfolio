import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import WordDetail from './pages/WordDetail';
import ThemeToggle from './components/ThemeToggle'; // <-- Import it

function App() {
  return (
    <BrowserRouter>
      {/* The toggle stays floating on all pages! */}
      <ThemeToggle />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/kata/:wordId" element={<WordDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
