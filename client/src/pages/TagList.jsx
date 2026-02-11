import { useState, useEffect } from 'react';
import api from '../config/api';
import {Link} from "react-router-dom";

function TagList() {
    const [tags, setTags] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchTags = async () => {
            try {
                const response = await api.get('/tags');
                setTags(response.data.data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchTags();
    }, []);

    if (loading) return <div>Loading tags...</div>;

    if (error) return <div>Error: {error}</div>;

    return (
        <div className="container">
            <p className="h1 font-bold">Blog Tags</p>
            {tags.map(tag => (
                <div key={tag.id} className="border my-3 p-4 rounded">
                    <Link to={`/tags/${tag.id}`} className="h-2">{tag.name}</Link>
                </div>
            ))}
        </div>
    );
}

export default TagList;