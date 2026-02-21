import Skeleton from "./Skeleton";

export default function PostCardSkeleton() {
  return (
    <div className="group relative bg-white dark:bg-zinc-800 rounded-xl border border-stone-200 dark:border-zinc-700 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10 dark:hover:shadow-amber-500/5 hover:-translate-y-1 my-5">
      {/* Featured image placeholder (optional - remove if not using images) */}
      <div className="aspect-[16/9] bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/20 dark:to-orange-900/20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 dark:opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-600 dark:bg-amber-500 text-white shadow-lg">
            -------------- --------- ---------
          </span>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title */}
        <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100 mb-3 line-clamp-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
          <Skeleton className="h-12 w-4/6 mb-2" />
        </h3>

        {/* Excerpt */}
        <Skeleton className="h-5 w-full mb-1" />
        <Skeleton className="h-5 w-full mb-1" />
        <Skeleton className="h-5 w-1/12 mb-4" />

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          <Skeleton className="h-4 w-1/12 mb-2" />
          <Skeleton className="h-4 w-1/12 mb-2" />
          <Skeleton className="h-4 w-1/12 mb-2" />
        </div>

        {/* Meta footer */}
        <div className="flex items-center justify-between pt-4 border-t border-stone-100 dark:border-zinc-700">
          <div className="flex items-center gap-3">
            {/* Author avatar */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-xs font-bold">
              X
            </div>
            <div className="text-sm">
              <p className="font-medium text-stone-900 dark:text-stone-100">
                ..........
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-500">
                ..........
              </p>
            </div>
          </div>

          {/* Read time */}
          <div className="flex items-center gap-1 text-xs text-stone-500 dark:text-stone-500">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>999</span>
          </div>
        </div>
      </div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-500/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}
