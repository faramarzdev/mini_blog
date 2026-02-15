import React from "react";
import PostCommentSingle from "./PostCommentSingle";

function PostComment({ comments }) {
  return (
    <>
      <h3 className="text-2xl font-extrabold text-black dark:text-white">
        Comments
      </h3>
      <hr />
      {comments && comments.length > 0 ? (
        comments.map((comment) => (
          <PostCommentSingle key={comment.id} comment={comment} />
        ))
      ) : (
        <p>No comments found.</p>
      )}
      <hr />
    </>
  );
}

export default PostComment;
