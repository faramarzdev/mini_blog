import Skeleton from "./Skeleton";

export default function PostCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 p-6 my-4 hover:shadow-md transition-shadow">
      <Skeleton className="h-6 w-3/4 mb-2" />
      <Skeleton className="h-3 w-1/4 mb-4" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-2/3 mb-4" />
      <Skeleton className="h-6 w-20 rounded-full" />
    </div>
  );
}
