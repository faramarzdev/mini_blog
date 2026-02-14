export default function Card({ children, className }) {
  let baseClasses =
    "bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 p-6 my-4 hover:shadow-md transition-shadow";
  if (className) {
    baseClasses += ` ${className}`;
  }
  return <div className={baseClasses}>{children}</div>;
}
