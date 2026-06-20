module.exports = (req, res, next) => {

  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "Authorization required"
    });
  }

  const encoded = authHeader.split(" ")[1];

  const decoded = Buffer
    .from(encoded, "base64")
    .toString();

  const [username, password] = decoded.split(":");

  if (
    username === process.env.AUTH_USER &&
    password === process.env.AUTH_PASS
  ) {
    next();
  } else {
    res.status(401).json({
      message: "Invalid credentials"
    });
  }
};