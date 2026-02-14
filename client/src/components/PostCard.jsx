import React from "react";
import { Link } from "react-router-dom";
import Card from "./card";

function PostCard({ post }) {
  return (
    <Card>
      <h2 className="text-xl font-bold text-gray-800 mb-2 dark:text-white">
        {post.title}
      </h2>
      <p className="text-gray-400 text-xs">
        {post.author.name} - at: {post.published_at}
      </p>
      <p className="text-gray-600 mb-4 line-clamp-2">
        {post.content.substring(0, 250)} ......
      </p>
      {post.category && (
        <div className="my-1">
          <Link
            className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded-full"
            to={`/categories/${post.category.id}`}
          >
            {post.category.name}
          </Link>
        </div>
      )}
      {post.tags && (
        <div className="">
          {post.tags.map((tag) => (
            <Link
              key={tag.id}
              className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded-full"
              to={`/tags/${tag.id}`}
            >
              {tag.name}
            </Link>
          ))}
        </div>
      )}
      <div className="mt-4">
        <Link
          className="bg-violet-500 py-1 px-4 dark:hover:bg-violet-800 hover:bg-violet-300 font-bold rounded-full mt-4"
          to={`/posts/${post.id}`}
        >
          Read more
        </Link>
      </div>
    </Card>
  );
}

export default PostCard;
