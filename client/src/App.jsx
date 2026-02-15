import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import PostList from "./pages/PostList";
import PostDetail from "./pages/PostDetail";
import CategoryList from "./pages/CategoryList.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import CategoryPosts from "./pages/CategoryPosts.jsx";
import TagList from "./pages/TagList.jsx";
import TagPosts from "./pages/TagPosts.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="App container mx-auto my-10">
        <ErrorBoundary>
          <Routes>
            <Route path="/posts/" element={<PostList />} />
            <Route path="/posts/:id" element={<PostDetail />} />
            <Route path="/categories/" element={<CategoryList />} />
            <Route path="/categories/:id" element={<CategoryPosts />} />
            <Route path="/tags/" element={<TagList />} />
            <Route path="/tags/:id" element={<TagPosts />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </ErrorBoundary>
      </div>
    </BrowserRouter>
  );
}

export default App;
