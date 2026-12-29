const fs = require("fs");
const path = require("path");

const filePath = path.join(
    __dirname,
    "../data/attendance.json"
);

// Get attendance for a particular date
function getAttendance(date) {
    const data = fs.readFileSync(filePath, "utf-8");
    const attendance = JSON.parse(data);

    return attendance[date] || [];
}

// Save attendance for a particular date
function saveAttendance(date, records) {
    const data = fs.readFileSync(filePath, "utf-8");
    const attendance = JSON.parse(data);

    attendance[date] = records;

    fs.writeFileSync(
        filePath,
        JSON.stringify(attendance, null, 4)
    );
}

module.exports = {
    getAttendance,
    saveAttendance
};