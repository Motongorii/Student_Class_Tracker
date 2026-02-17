
export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-blue-200 dark:from-gray-900 dark:to-gray-800">
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-10 max-w-xl w-full flex flex-col items-center">
        <h1 className="text-4xl font-bold text-blue-700 dark:text-blue-300 mb-4 text-center">Welcome to Student Class Tracker</h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 text-center">
          Effortlessly manage, track, and organize your classes and students. Get started by signing in or exploring the features below.
        </p>
        <div className="flex gap-4">
          <a href="/auth/signin" className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">Sign In</a>
          <a href="/auth/class-rep" className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition">Class Rep Portal</a>
        </div>
      </div>
    </main>
  );
}
