import React from "react";
import { Link } from "react-router-dom";
import PostDelete from "./PostDelete";

export default function PostsTable({ posts, reloadPosts }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="text-left text-lg font-medium text-slate-900 dark:text-slate-100 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">
            <th className="pb-3 pr-4">Title</th>
            <th className="pb-3 pr-4">Author</th>
            <th className="pb-3 pr-4">Category</th>
            <th className="pb-3 pr-4">Status/Publish Date</th>
            <th className="pb-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-700 text-xs text-slate-800 dark:text-slate-200">
          {posts && posts.length > 0 ? (
            posts.map((post) => (
              <tr
                key={post.id}
                className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
              >
                <td className="py-3 pr-4">
                  <p className="text-base truncate max-w-xs">{post.title}</p>
                </td>
                <td className="py-3 pr-4">{post.author?.name || "Unknown"}</td>
                <td className="py-3 pr-4">
                  {post.category?.name || "Uncategorized"}
                </td>
                <td className="py-3 pr-4">
                  {post.is_published ? (
                    <div
                      className="inline-flex items-center rounded-full me-2 bg-green-700 h-3 w-3"
                      title="Published"
                    ></div>
                  ) : (
                    <div
                      className="inline-flex items-center rounded-full me-2 bg-red-700 h-3 w-3"
                      title="Not Published"
                    ></div>
                  )}

                  {post.published_at}
                </td>
                <td className="py-3 pr-4 space-x-3">
                  <Link
                    to={`/admin/posts/${post.id}`}
                    className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                  >
                    Edit
                  </Link>
                  <PostDelete
                    id={post.id}
                    reloadPosts={reloadPosts}
                    btnClasses="text-sm text-red-400 hover:text-red-500 transition-colors"
                  />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="5"
                className="py-8 text-center text-slate-500 dark:text-slate-400"
              >
                No posts found. Create your first post!
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
