import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import News from './components/News';
import LoadingBar from 'react-top-loading-bar';

const App = () => {
  const [progress, setProgress] = useState(0);

  return (
    <Router>
      <Navbar />
      <LoadingBar color='#0000FF' progress={progress} />
      <Routes>
        <Route
          path="/"
          element={<News setProgress={setProgress} key="general" pageSize={6} country="in" category="general" />}
        />
        <Route
          path="/science"
          element={<News setProgress={setProgress} key="science" pageSize={6} country="in" category="science" />}
        />
        <Route
          path="/business"
          element={<News setProgress={setProgress} key="business" pageSize={6} country="in" category="business" />}
        />
        <Route
          path="/sports"
          element={<News setProgress={setProgress} key="sports" pageSize={6} country="in" category="sports" />}
        />
        <Route
          path="/entertainment"
          element={<News setProgress={setProgress} key="entertainment" pageSize={6} country="in" category="entertainment" />}
        />
        <Route
          path="/health"
          element={<News setProgress={setProgress} key="health" pageSize={6} country="in" category="health" />}
        />
        <Route
          path="/technology"
          element={<News setProgress={setProgress} key="technology" pageSize={6} country="in" category="technology" />}
        />
        {/* Add more routes as needed */}
      </Routes>
    </Router>
  );
};

export default App;
