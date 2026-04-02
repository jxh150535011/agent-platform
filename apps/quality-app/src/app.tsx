import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// 导入页面组件
import DataDashboard from './pages/data-dashboard/index';
import AutomatedTests from './pages/automated-tests/index';
import JsErrors from './pages/js-errors/index';

interface AppProps {
  basename?: string;
}

const App: React.FC<AppProps> = ({ basename = 'quality' }) => {
  return (
    <Router basename={`/${basename}`}>
      <Routes>
        <Route path="/" element={<Navigate to="/data-dashboard" replace />} />
        <Route path="/data-dashboard" element={<DataDashboard />} />
        <Route path="/automated-tests" element={<AutomatedTests />} />
        <Route path="/js-errors" element={<JsErrors />} />
      </Routes>
    </Router>
  );
};

export default App;