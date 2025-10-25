export default function Dashboard() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center px-6">
      <h1 className="text-4xl font-extrabold text-indigo-900 mb-4">
        Welcome to Your Dashboard
      </h1>

      <p className="max-w-2xl text-gray-700 text-lg leading-relaxed">
        This is your personalized space to manage and monitor reported issues.
        From here, you can view submitted reports, track their status, and gain
        insights into community activities. Stay informed, take action, and help
        make your neighborhood a better place.
      </p>
    </div>
  );
}
