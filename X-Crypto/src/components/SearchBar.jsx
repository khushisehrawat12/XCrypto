export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search cryptocurrency..."
      className="w-full md:w-1/2 p-3 rounded-lg bg-gray-200 dark:bg-gray-800 
                 text-black dark:text-white outline-none mb-6"
    />
  );
}
