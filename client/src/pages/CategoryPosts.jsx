import {useState, useEffect} from 'react';
import {useParams} from 'react-router-dom';
import api from '../config/api';
import PostCard from "../components/PostCard.jsx";


function CategoryPosts() {
    const {id} = useParams();

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await api.get(`/categories/${id}`);
                setPosts(response.data.data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchPosts();
    }, [id]);


    if (loading) return <div>Loading...</div>;
    if (posts.length < 1) return <div>Category has no post!</div>;
    if (error) return <div>Error: {error.message}</div>;

    return (
        <>
            {posts.map(post => (
                <PostCard key={post.id} post={post} />
            ))}
        </>
    );
}

export default CategoryPosts;