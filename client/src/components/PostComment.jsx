import React from "react";

function PostComment({ comments }) {
  return (
    <>
      <h3 className="text-2xl font-extrabold text-black dark:text-white">
        Comments
      </h3>
      {comments > 0 ? (
        comments.map((comment) => (
          <div key={comment.id}>
            <p style={{ fontSize: "9px" }}>
              {comment.user.name} - {comment.created_at}
            </p>
            <p>{comment.content}</p>
          </div>
        ))
      ) : (
        <p>No comments found.</p>
      )}
      <hr />
    </>
  );
}

export default PostComment;
