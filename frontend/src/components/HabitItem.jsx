import React from "react";

export default function HabitItem({ habit, toggleHabit, removeHabit }) {
  const today = new Date().toISOString().split("T")[0];
  const doneToday = habit.records.includes(today);

  return (
    <div className="flex items-center justify-between bg-white shadow p-3 mb-2 rounded">
      <span className={doneToday ? "line-through text-gray-500" : ""}>
        {habit.name}
      </span>
      <div className="flex gap-2">
        <button
          onClick={() => toggleHabit(habit.id)}
          className={`px-3 py-1 rounded ${doneToday ? "bg-green-500" : "bg-gray-300"}`}
        >
          {doneToday ? "✔" : "Marcar"}
        </button>
        <button
          onClick={() => removeHabit(habit.id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Remover
        </button>
      </div>
    </div>
  );
}
