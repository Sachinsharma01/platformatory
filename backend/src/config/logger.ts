// setup a winston logger here
import winston from "winston";

interface LogMessage {
  timestamp: string;
  level: string;
  message: string;
  data?: any;
}

// Define colors for different log levels
const colors = {
  error: '\x1b[31m', // Red
  warn: '\x1b[33m',  // Yellow
  info: '\x1b[32m',  // Green
  debug: '\x1b[34m', // Blue
  reset: '\x1b[0m'   // Reset color
};

const logger = winston.createLogger({
  level: process.env.NODE_ENV === "production" ? "info" : "debug",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.printf((info) => {
      const color = colors[info.level as keyof typeof colors] || colors.reset;
      let message = `[${info.timestamp}] ${color}${info.level.toUpperCase()}${colors.reset}: ${
        info.message
      }`;
      if (info.data) {
        message += `\n${JSON.stringify(info.data)}`;
      }
      return message; 
    })
  ),
  transports: [new winston.transports.Console()],
});

export default logger;
