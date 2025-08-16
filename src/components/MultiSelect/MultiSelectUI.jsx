export default function MultiSelectUI({
  options,
  selectedOptions,
  isOpen,
  search,
  filteredOptions,
  placeholder,
  toggleDropdown,
  handleSelect,
  handleClearOne,
  handleClearAll,
  setSearch,
}) {
  return (
    <div className="w-72">
      <div className="flex flex-wrap gap-2 mb-2">
        {selectedOptions.map((val) => {
          const option = options.find((opt) => opt.value === val);
          return (
            <span
              key={val}
              className="bg-blue-500 text-white px-2 py-1 rounded flex items-center"
            >
              {option?.label}
              <button
                onClick={() => handleClearOne(val)}
                className="ml-2 text-xs hover:text-red-300"
              >
                ✕
              </button>
            </span>
          );
        })}
        {selectedOptions.length > 0 && (
          <button
            onClick={handleClearAll}
            className="text-sm text-red-500 underline ml-2"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="relative">
        <button
          onClick={toggleDropdown}
          className="w-full border px-3 py-2 rounded bg-white text-left"
        >
          {placeholder || "Time zone"}
        </button>

        {isOpen && (
          <div className="absolute z-10 w-full border rounded bg-white mt-1 max-h-60 overflow-y-auto">
            <input
              type="text"
              placeholder="Поиск..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border-b px-2 py-1"
            />
            {filteredOptions.map((option) => (
              <div
                key={option.value}
                onClick={() => handleSelect(option)}
                className={`px-3 py-2 cursor-pointer hover:bg-gray-100 ${
                  selectedOptions.includes(option.value) ? "bg-blue-100" : ""
                }`}
              >
                {option.label}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}