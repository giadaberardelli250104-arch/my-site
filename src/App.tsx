import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import Indicators from './pages/Indicators';
import Methodology from './pages/Methodology';
import NotFound from './pages/NotFound';
import Project from './pages/Project';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="progetto" element={<Project />} />
        <Route path="indicatori" element={<Indicators />} />
        <Route path="metodologia" element={<Methodology />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
