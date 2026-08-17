export default function SearchProducts({
  searchTerm,
  onSearch,
  resultCount,
  totalProducts,
}) {
  return (
    <div className="mb-8 rounded-[26px] bg-[#C4D2E1] p-5 shadow-[8px_8px_16px_#a6b3c0,-8px_-8px_16px_#e2f1ff]">
      <div className="relative">
        <span className="absolute left-5 top-1/2 -translate-y-1/2 text-lg">
          🔍
        </span>

        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full rounded-2xl bg-[#C4D2E1] py-4 pl-12 pr-5 text-sm font-medium text-[#2C3A47] outline-none shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff] placeholder:text-[#71808F]"
        />
      </div>

      <div className="mt-4 flex justify-between px-1">
        <p className="text-xs font-bold text-[#4E5F70]">
          {resultCount} of {totalProducts} products
        </p>

        {searchTerm && (
          <button
            onClick={() => onSearch("")}
            className="text-xs font-bold text-[#4E5F70] hover:text-[#2C3A47]"
          >
            Clear ×
          </button>
        )}
      </div>
    </div>
  );
}
