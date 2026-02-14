import PostCardSkeleton from "./PostCardSkeleton";

export default function PostsLoading() {
  return (
    <>
      <h2 className="text-2xl font-extrabold mb-4">Loading Posts</h2>
      {[...Array(3)].map((_, i) => (
        <PostCardSkeleton key={i} />
      ))}
    </>
  );
}
