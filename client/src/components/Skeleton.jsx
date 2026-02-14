export default function Skeleton({ className = "" }) {
  return (
    <div
      className={`animate-pulse bg-gray-100 dark:bg-gray-900 rounded ${className}`}
    />
  );
}
