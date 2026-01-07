import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useParams } from 'react-router-dom';
import api from '../config/api';

function PostCreateComment({ onCommentAdded }) {
    const { isAuthenticated } = useAuth();
    const { id: postId } = useParams();
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (content.trim() === '') {
            setError('Comment cannot be empty');
            return;
        }
        setLoading(true);
        try {
            await api.post(`/posts/${postId}/comments`, {content})
            setContent('')
            onCommentAdded();
        }catch(error) {
            setError(error.response?.data?.message || 'Failed to save comment.');
        }finally {
            setLoading(false);
        }
    };

    if (!isAuthenticated) {
        return (
            <div style={{ padding: '10px', backgroundColor: '#f0f0f0' }}>
                <p>Please <a href="/login">login</a> to comment</p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit}>
            <h4>Add a Comment</h4>

            {error && <div style={{ color: 'red' }}>{error}</div>}

            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your comment..."
                required
                style={{ width: '100%', minHeight: '80px', padding: '8px' }}
            />

            <button
                type="submit"
                disabled={loading}
                style={{ marginTop: '10px', padding: '8px 16px' }}
            >
                {loading ? 'Posting...' : 'Post Comment'}
            </button>
        </form>
    );
}

export default PostCreateComment;