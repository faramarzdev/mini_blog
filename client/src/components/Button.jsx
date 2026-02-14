export default function Button({ children, className, ...props }) {
  let baseClasses =
    "w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition-colors my-4";
  if (className) {
    baseClasses += ` ${className}`;
  }

  return (
    <button className={baseClasses} {...props}>
      {children}
    </button>
  );
}
