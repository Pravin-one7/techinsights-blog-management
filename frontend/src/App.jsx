
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Admin from './Admin';
import BlogDetails from './pages/BlogDetails.jsx';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/blog/:id" element={<BlogDetails />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
