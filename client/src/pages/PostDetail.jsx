import {useState, useEffect} from 'react';
import {Link, useParams} from 'react-router-dom';  // Gets :id from URL!
import api from '../config/api';
import PostComment from '../components/PostComment';
import PostCreateComment from '../components/PostCreateComment'


function PostDetail() {
    const {id} = useParams();  // Extracts id from /posts/:id

    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [postResponse, commentsResponse] = await Promise.all([
                    api.get(`/posts/${id}`),
                    api.get(`/posts/${id}/comments`)
                ]);

                setPost(postResponse.data);
                setComments(commentsResponse.data.data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);  // Re-fetch if id changes

    if (loading) return <div>Loading...</div>;
    if (!post) return <div>Post not found</div>;
    if (error) return <div>Error: {error.message}</div>;

    const refreshComments = async () => {
        try {
            const response = await api.get(`/posts/${id}/comments`);
            setComments(response.data.data);
        } catch (err) {
            console.error('Failed to refresh comments:', err);
        }
    };
    return (
        <div style={{border: '2px solid #ccc', borderRadius: '20px', margin: '10px', padding: '10px'}}>
            <h1>{post.title}</h1>
            <p style={{fontSize: '10px'}}>{post.author.name} - {post.published_at}</p>
            <p>{post.content}</p>

            <hr/>
            {post.category &&
                <>
                    <b>Category: </b><Link to={`/categories/${post.category.id}`}>{post.category.name}</Link>
                    <br/>
                </>
            }

            {post.tags.length &&
                <>
                    <b>Tags:</b>
                    {post.tags.map(tag => (
                        <span><Link to={`/tags/${tag.id}`}>{tag.name}</Link>, </span>
                    ))}
                </>
            }
            <hr/>
            <Link to="/">← Back to all posts</Link>
            <div style={{border: '1px solid #ccc', borderRadius: '20px', margin: '10px', padding: '10px'}}>
                <PostComment comments={comments}/>
                <PostCreateComment onCommentAdded={refreshComments}/>
            </div>
        </div>
    );
}

export default PostDetail;