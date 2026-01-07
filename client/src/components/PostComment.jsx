import React from 'react';

function PostComment({comments}) {
    return (
        <>
            <h3>Comments</h3>
            {comments.length > 0 ? (
                comments.map(comment => (
                    <div key={comment.id}>
                        <p style={{fontSize: '9px'}}>{comment.user.name} - {comment.created_at}</p>
                        <p>{comment.content}</p>
                    </div>
                ))
            ) : (
                <p>No comments found.</p>
            )}
            <hr/>
        </>
    );
}

export default PostComment;