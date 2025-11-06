import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import About from './About';
import Home from './Home';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col items-center p-8">
        <div className="w-full max-w-xl text-center">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>

          <div className="mt-6 flex justify-center gap-4">
            <Link
              to="/"
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
            >
              หน้าแรก
            </Link>
            <Link
              to="/about"
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
            >
              เกี่ยวกับเรา
            </Link>
          </div>
        </div>
      </div>
    </Router>
  );
};

export default App;
