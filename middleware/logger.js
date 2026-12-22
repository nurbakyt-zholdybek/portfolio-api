// Custom middleware: prints every request (method, URL, time) to the console.
function logger(req, res, next) {
  const time = new Date().toISOString();
  console.log(`[${time}] ${req.method} ${req.originalUrl}`);
  next();
}

module.exports = logger;
