import { useState, useEffect } from "react";
import api from "../config/api";
import { Link } from "react-router-dom";
import Card from "../components/card";
import Pagination from "../components/Pagination";

function CategoryList() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get(`/categories/?page=${page}`);
        setCategories(response.data.data);
        setMeta(response.data.meta);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchCategories();
  }, [page]);

  if (loading) return <div>Loading categories...</div>;

  if (error) return <div>Error: {error}</div>;

  return (
    <div className="container">
      <p className="h1 font-bold">Blog Categories</p>
      {categories.map((category) => (
        <Card key={category.id} className="border my-3 p-4 rounded">
          <Link
            to={`/categories/${category.id}`}
            className="text-2xl font-bold text-blue-600"
          >
            {category.name}
          </Link>
          <br />
          {category.description}
        </Card>
      ))}
      <Pagination meta={meta} onPageChange={setPage} loading={loading} />
    </div>
  );
}

export default CategoryList;
