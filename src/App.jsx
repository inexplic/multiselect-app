import { useEffect, useState } from "react";
import Multiselect from "./components/Multiselect/MultiSelect.jsx";

export default function App() {
  const [options, setOptions] = useState([]);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    fetch("https://timeapi.io/api/timezone/availabletimezones")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((zone) => ({
          label: zone,
          value: zone,
        }));
        setOptions(formatted);
      })
      .catch((err) => console.error("Ошибка загрузки:", err));
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="p-6 bg-white shadow rounded">
        <h1 className="text-xl font-bold mb-4">Select time zones</h1>
        <Multiselect
          options={options}
          selectedOptions={selected}
          onSelectionChange={setSelected}
          placeholder="Time zone"
        />
      </div>
    </div>
  );
}
