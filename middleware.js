const fs = require('fs');
const path = require('path');

// Ensure logs directory exists
const logsDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

const logFile = path.join(logsDir, 'requests.log');

// Request logging middleware
const requestLogger = (req, res, next) => {
  const startTime = Date.now();
  
  // Log request start
  const requestInfo = {
    timestamp: new Date().toISOString(),
    method: req.method,
    url: req.url,
    ip: req.ip || req.connection.remoteAddress,
    userAgent: req.get('User-Agent')?.substring(0, 100) || 'unknown'
  };

  // Override response end to capture status and response time
  const originalEnd = res.end;
  res.end = function(chunk, encoding) {
    const responseTime = Date.now() - startTime;
    const statusCode = res.statusCode || 200;
    
    const logEntry = `[${requestInfo.timestamp}] ${requestInfo.method} ${requestInfo.url} - Status: ${statusCode} - Response Time: ${responseTime}ms - IP: ${requestInfo.ip} - UA: ${requestInfo.userAgent}\n`;
    
    // Write to log file (async, non-blocking)
    fs.appendFile(logFile, logEntry, (err) => {
      if (err) console.error('Error writing to log file:', err);
    });
    
    // Call original end function
    originalEnd.call(this, chunk, encoding);
  };

  next();
};

module.exports = requestLogger;