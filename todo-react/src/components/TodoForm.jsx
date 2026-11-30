import { useState } from "react";

export default function TodoForm({ onTambah }) {
  const [inputTeks, setInputTeks] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanText = inputTeks.trim();
    if (!cleanText) return;

    onTambah(cleanText);
    setInputTeks("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          className="todo-input"
          placeholder="Tulis tugas baru di sini..."
          value={inputTeks}
          onChange={(e) => setInputTeks(e.target.value)}
          autoFocus
        />
        <button type="submit" className="btn-tambah" title="Tambahkan Tugas">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          <span>Tambah</span>
        </button>
      </div>
    </form>
  );
}
