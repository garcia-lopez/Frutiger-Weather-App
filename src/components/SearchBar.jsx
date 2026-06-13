import { useState } from "react";
import Button from "./Button";

export default function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;

    const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]*$/;

    if (regex.test(value)) {
      setCity(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!city.trim()) return;

    onSearch(city.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="frutiger-form">
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={handleChange}
        className="frutiger-input"
      />

      <Button text="Search" type="submit" />
    </form>
  );
}