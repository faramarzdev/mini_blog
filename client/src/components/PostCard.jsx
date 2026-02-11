import React from 'react';
import {Link} from "react-router-dom";

function PostCard({post}) {
    return (
        <div className="border my-3 p-4 rounded">
            <h2>{post.title}</h2>
            <p>{post.content.substring(0, 100)}...</p>
            {post.category &&
                <span className="button" key={post.category.id}>{post.category.name}</span>
            }
            <br/>
            <Link to={`/posts/${post.id}`}>Read more</Link>
        </div>
    );
}

export default PostCard;