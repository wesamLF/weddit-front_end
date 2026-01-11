    import { Search } from "lucide-react";

const SearchBar = () => {

  return (
    <div className="flex items-center w-full max-w-content-container  bg-gray-100 rounded-2xl px-4 py-2 shadow-sm focus-within:ring-2
     focus-within:ring-blue-500">
      <Search className="text-gray-500 w-5 h-5 mr-2" />
      <input
        type="text"
        placeholder="Search..."
        className="bg-transparent flex-1 outline-none text-gray-700 placeholder-gray-400"
      />
    </div>
  )
}

export default SearchBar