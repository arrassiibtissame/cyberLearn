export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-6">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        Your Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Card */}
        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Courses Enrolled
          </h2>
          <p className="text-3xl font-bold text-blue-600 mt-2">5</p>
        </div>

        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Lessons Completed
          </h2>
          <p className="text-3xl font-bold text-green-600 mt-2">42</p>
        </div>

        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Certificates Earned
          </h2>
          <p className="text-3xl font-bold text-purple-600 mt-2">2</p>
        </div>
      </div>
    </div>
  );
}
