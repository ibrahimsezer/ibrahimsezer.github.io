import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home.js';
import Blog from './pages/Blog.js';
import ScrollToTop from './helper/scroll-to-top/scroll-to-top.tsx';
import CustomCursor from './components/basic-components/CustomCursor.js';

function App() {
  return (
    <>
      <CustomCursor />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ScrollToTop />
    </>
  );
}

export default App;
