const habitService = require("../services/habitService");

exports.getHabits = (req, res) => {
    const habits = habitService.getHabits();
    res.json(habits);
};

exports.createHabit = (req, res) => {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: "Name is required" });

    const habit = habitService.createHabit(name);
    res.status(201).json(habit);
};

exports.completeHabit = (req, res) => {
    try {
        const habit = habitService.completeHabit(req.params.id);
        res.json(habit);
    } catch (err) {
        res.status(404).json({ error: err.message });
    }
};

exports.deleteHabit = (req, res) => {
    try {
        habitService.deleteHabit(req.params.id);
        res.json({ message: "Habit deleted" });
    } catch (err) {
        res.status(404).json({ error: err.message });
    }
};
