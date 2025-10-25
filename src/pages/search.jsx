export default function search() {
  return (
    <div className="max-w-md mx-auto">
      <input
        className="w-full border p-2"
        placeholder="Search for an issue..."
      />
      <p className="mt-4 text-center">Search results will appear here.</p>
    </div>
  );
}