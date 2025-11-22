const express = require("express");
const router = express.Router();
const habitController = require("../controllers/habitController");

router.get("/habits", habitController.getHabits);
router.post("/habits", habitController.createHabit);
router.patch("/habits/:id/complete", habitController.completeHabit);
router.delete("/habits/:id", habitController.deleteHabit);

// Mocked AI suggestions endpoint (bonus)
router.post("/suggest-habits", (req, res) => {
    const { goal } = req.body || {};
    if (!goal) return res.status(400).json({ error: "goal is required in body" });

    const suggestions = [
        `Daily ${goal}`,
        `${goal} Routine`,
        `Improve ${goal} Habit`
    ];

    res.json({ suggestions });
});

module.exports = router;
