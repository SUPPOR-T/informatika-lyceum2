import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { GradeTasksPage } from './pages/GradeTasksPage';
import { AIToolsPage } from './pages/AIToolsPage';
import { GalleryPage } from './pages/GalleryPage';
export function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tasks/:grade" element={<GradeTasksPage />} />
          <Route path="/ai-tools" element={<AIToolsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
        </Routes>
      </Layout>
    </Router>);

}