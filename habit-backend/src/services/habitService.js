const { v4: uuid } = require("uuid");
const { readJson, writeJson } = require("../utils/fileDb");
const dataFile = process.env.DATA_FILE || "./src/data/habits.json";

class HabitService {

    getHabits() {
        return readJson(dataFile);
    }

    createHabit(name) {
        const habits = readJson(dataFile);

        const newHabit = {
            id: uuid(),
            name,
            streak: 0,
            lastCompleted: null
        };

        habits.push(newHabit);
        writeJson(dataFile, habits);
        return newHabit;
    }

    completeHabit(id) {
        const habits = readJson(dataFile);
        const habit = habits.find(h => h.id === id);
        if (!habit) throw new Error("Habit not found");

        const today = new Date().toISOString().split("T")[0];

        if (habit.lastCompleted !== today) {
            habit.streak += 1;
            habit.lastCompleted = today;
        }

        writeJson(dataFile, habits);
        return habit;
    }

    deleteHabit(id) {
        const habits = readJson(dataFile);
        const newList = habits.filter(h => h.id !== id);

        if (newList.length === habits.length) {
            throw new Error("Habit not found");
        }

        writeJson(dataFile, newList);
        return true;
    }
}

module.exports = new HabitService();
