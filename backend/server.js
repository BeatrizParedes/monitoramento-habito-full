const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = "habits.json";

function readData() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE));
  } catch {
    return [];
  }
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

app.get("/habits", (req, res) => {
  res.json(readData());
});

app.post("/habits", (req, res) => {
  const data = readData();
  const newHabit = { id: Date.now(), name: req.body.name, records: [] };
  data.push(newHabit);
  saveData(data);
  res.json(newHabit);
});

app.put("/habits/:id/toggle", (req, res) => {
  const data = readData();
  const habit = data.find(h => h.id == req.params.id);
  if (!habit) return res.status(404).send("Hábito não encontrado");

  const today = new Date().toISOString().split("T")[0];
  if (habit.records.includes(today)) {
    habit.records = habit.records.filter(d => d !== today);
  } else {
    habit.records.push(today);
  }

  saveData(data);
  res.json(habit);
});

app.delete("/habits/:id", (req, res) => {
  let data = readData();
  data = data.filter(h => h.id != req.params.id);
  saveData(data);
  res.sendStatus(204);
});

app.listen(5000, () => console.log("✅ Backend rodando em http://localhost:5000"));
