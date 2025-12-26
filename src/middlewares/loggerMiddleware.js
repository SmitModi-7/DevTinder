const fs = require("fs");
const path = require("path");

// Create logs folder if not exists
const logDir = path.join(__dirname, "..", "logs");
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

function formatIST() {
  const date = new Date();

  // Convert to IST using locale string
  const istString = date.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour12: false
  });

  // istString = "06/12/2025, 13:42:33"  (DD/MM/YYYY format)
  const [d, m, y, hh, mm, ss] = istString
    .replace(",", "")
    .split(/\/| |:/);

  return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")} ${hh}:${mm}:${ss}`;
}


const logFilePath = path.join(logDir, "access.log");
const logger = (req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;


    // Indian Time Zone
    const timestampIST = formatIST();

    const log = `${timestampIST} | ${req.method} ${req.originalUrl} | ${res.statusCode} | ${duration}ms | IP: ${req.ip}\n`;

    // Append log to file asynchronously (non-blocking)
    fs.appendFile(logFilePath, log, (err) => {
      if (err) console.error("❌ Failed to write log:", err);
    });

  });

  next();
};

module.exports = {logger};
