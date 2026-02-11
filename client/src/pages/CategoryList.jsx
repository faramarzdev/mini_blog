import { useState, useEffect } from 'react';
import api from '../config/api';
import {Link} from "react-router-dom";

function CategoryList() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await api.get('/categories');
                setCategories(response.data.data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    if (loading) return <div>Loading categories...</div>;

    if (error) return <div>Error: {error}</div>;

    return (
        <div className="container">
            <p className="h1 font-bold">Blog Categories</p>
            {categories.map(category => (
                <div key={category.id} className="border my-3 p-4 rounded">
                    <Link to={`/categories/${category.id}`} className="h-2">{category.name}</Link>
                </div>
            ))}
        </div>
    );
}

export default CategoryList;