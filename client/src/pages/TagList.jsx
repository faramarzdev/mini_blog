import { useState, useEffect } from "react";
import api from "../config/api";
import { Link } from "react-router-dom";
import Pagination from "../components/Pagination";
import Card from "../components/card";

function TagList() {
  const [tags, setTags] = useState([]);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const response = await api.get(`/tags/?page=${page}`);
        setTags(response.data.data);
        setMeta(response.data.meta);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchTags();
  }, [page]);

  if (loading) return <div>Loading tags...</div>;

  if (error) return <div>Error: {error}</div>;

  return (
    <div className="container">
      <p className="h1 font-bold">Blog Tags</p>
      {tags.map((tag) => (
        <Card className="border my-3 p-4 rounded" key={tag.id}>
          <Link to={`/tags/${tag.id}`} className="font-bold text-xl">
            {tag.name}
          </Link>
        </Card>
      ))}
      <Pagination meta={meta} onPageChange={setPage} loading={loading} />
    </div>
  );
}

export default TagList;
