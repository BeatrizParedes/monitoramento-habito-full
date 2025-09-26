import React, { useState } from "react";

export default function AddHabit({ addHabit }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    addHabit(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4 justify-center">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Novo hábito..."
        className="border rounded px-3 py-2 w-64"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Adicionar
      </button>
    </form>
  );
}
