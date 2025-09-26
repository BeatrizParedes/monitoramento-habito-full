import React, { useState, useEffect } from "react";
import AddHabit from "./components/AddHabit";
import HabitList from "./components/HabitList";

const API = "http://localhost:5000/habits";

export default function App() {
  const [habits, setHabits] = useState([]);

  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => setHabits(data));
  }, []);

  const addHabit = (name) => {
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name })
    })
      .then(res => res.json())
      .then(newHabit => setHabits([...habits, newHabit]));
  };

  const toggleHabit = (id) => {
    fetch(`${API}/${id}/toggle`, { method: "PUT" })
      .then(res => res.json())
      .then(updatedHabit => {
        setHabits(habits.map(h => h.id === id ? updatedHabit : h));
      });
  };

  const removeHabit = (id) => {
    fetch(`${API}/${id}`, { method: "DELETE" })
      .then(() => setHabits(habits.filter(h => h.id !== id)));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">📊 Monitor de Hábitos</h1>
      <AddHabit addHabit={addHabit} />
      <HabitList habits={habits} toggleHabit={toggleHabit} removeHabit={removeHabit} />
    </div>
  );
}
