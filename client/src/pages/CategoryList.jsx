import { useState, useEffect } from "react";
import api from "../config/api";
import { Link } from "react-router-dom";
import Card from "../components/card";
import Pagination from "../components/Pagination";
import AlertDanger from "../components/AlertDanger";
import LoadingSpinner from "../components/LoadingSpinner";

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

  if (loading) return <LoadingSpinner size="exl" />;

  if (error) return <AlertDanger message={error} />;

  return (
    <div>
      <h1 className="font-extrabold text-4xl mb-8">Blog Categories</h1>
      {categories.map((category) => (
        <Card key={category.id} className="border my-3 p-4 rounded">
          <Link
            to={`/categories/${category.id}`}
            className="text-2xl font-bold text-amber-600"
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
