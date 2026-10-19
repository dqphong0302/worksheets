import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import './i18n';
import './index.css';

// EditorPage kéo theo toàn bộ 15 generator + thư viện xuất file (≈1,2 MB), nên chỉ tải khi mở /editor.
const EditorPage = lazy(() => import('./pages/EditorPage').then(m => ({ default: m.EditorPage })));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="grid h-screen place-items-center text-slate-400">Đang tải…</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/editor/:type" element={<EditorPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
