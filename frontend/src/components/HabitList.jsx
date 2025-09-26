import React from "react";
import HabitItem from "./HabitItem";

export default function HabitList({ habits, toggleHabit, removeHabit }) {
  return (
    <div className="max-w-md mx-auto">
      {habits.length === 0 && <p className="text-center text-gray-500">Nenhum hábito ainda</p>}
      {habits.map(habit => (
        <HabitItem key={habit.id} habit={habit} toggleHabit={toggleHabit} removeHabit={removeHabit} />
      ))}
    </div>
  );
}
