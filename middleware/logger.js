const requestLogger = (req, res, next) => {
  const start = Date.now();
  console.log(`${req.method} ${req.url}`);

  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.url} -> ${res.statusCode} (${duration}ms)`);
  });

next();////next() tells Express.js to continue to the next middleware or route handler—without it, the request just stops. CHANGE NO.2
};

module.exports = requestLogger;
