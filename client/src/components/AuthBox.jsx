export default function AuthBox({ title, children }) {
  return (
    <>
      <div className="min-h-screen flex items-center justify-center">
        <div className="p-8 rounded-2xl shadow-lg w-full max-w-md border bg-white dark:bg-gray-800">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            {title}
          </h2>
          {children}
        </div>
      </div>
    </>
  );
}
