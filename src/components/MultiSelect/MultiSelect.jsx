import { useState } from "react";
import MultiSelectUI from "./MultiSelectUI";

export default function MultiSelect({ options, selectedOptions, onSelectionChange, placeholder }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleSelect = (option) => {
    if (selectedOptions.includes(option.value)) {
      onSelectionChange(selectedOptions.filter((val) => val !== option.value));
    } else {
      onSelectionChange([...selectedOptions, option.value]);
    }
  };

  const handleClearOne = (value) => {
    onSelectionChange(selectedOptions.filter((val) => val !== value));
  };

  const handleClearAll = () => {
    onSelectionChange([]);
  };

  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MultiSelectUI
      options={options}
      selectedOptions={selectedOptions}
      isOpen={isOpen}
      search={search}
      filteredOptions={filteredOptions}
      placeholder={placeholder}
      toggleDropdown={toggleDropdown}
      handleSelect={handleSelect}
      handleClearOne={handleClearOne}
      handleClearAll={handleClearAll}
      setSearch={setSearch}
    />
  );
}