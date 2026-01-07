import { useState, useEffect } from 'react';
import api from '../config/api';
import {Link} from "react-router-dom";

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
        <div>
            <h1>Blog Posts</h1>
            {posts.map(post => (
                <div key={post.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
                    <h2>{post.title}</h2>
                    <p>{post.content.substring(0, 100)}...</p>
                    <Link to={`/posts/${post.id}`}>Read more</Link>
                </div>
            ))}
        </div>
    );
}

export default PostList;