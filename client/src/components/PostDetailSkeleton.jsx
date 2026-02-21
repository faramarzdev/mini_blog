import Skeleton from "./Skeleton";

export default function PostDetailSkeleton() {
  return (
    <div className="border rounded-xl p-4 animate-pulse">
      <article className="max-w-6xl mx-auto">
        <button className="inline-flex items-center gap-2 mb-8 text-stone-600 hover:text-amber-600 dark:text-stone-400 dark:hover:text-amber-400 transition-colors group">
          <svg
            className="w-5 h-5 transition-transform group-hover:-translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span className="font-medium">Back to articles</span>
        </button>
        {/* Category badge */}
        <Skeleton className="h-5 w-1/4 mb-2 rounded-full" />
        {/* Title */}
        <Skeleton className="h-16 w-3/4 mb-2" />
        {/* Meta info */}
        <div className="flex flex-wrap items-center gap-6 pb-8 mb-8 border-b border-stone-200 dark:border-zinc-700">
          {/* Author */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-lg font-bold">
              X
            </div>
            <div>
              <div className="font-semibold text-stone-900 dark:text-stone-100">
                <Skeleton className="h-6 w-3/4 mb-2" />
              </div>
              <div className="text-sm text-stone-500 dark:text-stone-500">
                <Skeleton className="h-4 w-3/4 mb-2" />
              </div>
            </div>
          </div>

          <div className="h-6 w-px bg-stone-200 dark:bg-zinc-700" />

          {/* Read time */}
          <div className="flex items-center gap-2 text-stone-600 dark:text-stone-400">
            <svg
              className="w-5 h-5"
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
            <span className="text-sm font-medium">99</span>
          </div>
        </div>
        {/* Featured image placeholder (optional) */}
        <div className="aspect-[21/9] rounded-2xl bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/20 dark:to-orange-900/20 mb-12 overflow-hidden relative">
          <div
            className="absolute inset-0 opacity-10 dark:opacity-5"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>
        {/* Content */}
        <div className="prose prose-lg prose-stone dark:prose-invert max-w-none mb-12">
          <div className="text-stone-700 dark:text-stone-300 leading-relaxed whitespace-pre-wrap">
            <Skeleton className="h-6 w-3/4 mb-2" />
            <Skeleton className="h-3 w-1/4 mb-4" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-2/3 mb-4" />
            <Skeleton className="h-6 w-20 rounded-full" />
          </div>
        </div>
        {/* Tags */}
        <div className="flex flex-wrap gap-2 pb-8 mb-8 border-b border-stone-200 dark:border-zinc-700">
          <span className="text-sm font-medium text-stone-600 dark:text-stone-400 mr-2">
            Tags:
          </span>
          <Skeleton className="h-6 w-1/12 mb-2" />
          <Skeleton className="h-6 w-1/12 mb-2" />
        </div>
      </article>

      <div className="border rounded-2xl p-4 mt-5">
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-2/3 mb-4" />
      </div>
    </div>
  );
}
