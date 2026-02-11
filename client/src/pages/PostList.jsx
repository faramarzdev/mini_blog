import {useState, useEffect} from 'react';
import api from '../config/api';
import {Link} from "react-router-dom";
import PostCard from "../components/PostCard.jsx";

function PostList() {
    // State to store posts
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch posts when component loads
    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await api.get('/posts');
                setPosts(response.data.data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchPosts();
    }, []); // Empty array means "run once when component mounts"

    // Render loading state
    if (loading) return <div>Loading posts...</div>;

    // Render error state
    if (error) return <div>Error: {error}</div>;

    // Render posts
    return (
        <div className="container">
            <p className="h1 font-bold">Blog Posts</p>
            {posts.map(post => (
                <PostCard post={post} />
            ))}
        </div>
    );
}

export default PostList;