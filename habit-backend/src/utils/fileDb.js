const fs = require("fs");
const path = require("path");

function readJson(filePath) {
    const fullPath = path.resolve(filePath);
    if (!fs.existsSync(fullPath)) return [];
    try {
        const content = fs.readFileSync(fullPath, "utf8");
        return JSON.parse(content || "[]");
    } catch (err) {
        return [];
    }
}

function writeJson(filePath, data) {
    const fullPath = path.resolve(filePath);
    fs.writeFileSync(fullPath, JSON.stringify(data, null, 2));
}

module.exports = { readJson, writeJson };
