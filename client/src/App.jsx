import { BrowserRouter, Routes, Route } from 'react-router-dom';

// We'll create these components next
import PostList from './pages/PostList';
import PostDetail from './pages/PostDetail';
import Login from "./pages/Login.jsx";
import Navbar from "./components/Navbar.jsx";

function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <div className="App">
                <Routes>
                    <Route path="/" element={<PostList />} />
                    <Route path="/posts/:id" element={<PostDetail />} />
                    <Route path="/login" element={<Login />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;