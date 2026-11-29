// Example: all three project vulnerability categories in one JavaScript file.
const crypto = require("crypto");

// Security Misconfiguration (OWASP A02:2025)
function configureApp(app, cors) {
  app.use(cors({ origin: "*" }));
}

// Injection (OWASP A05:2025)
function findUser(db, req) {
  const id = req.query.id;
  const sql = "SELECT * FROM users WHERE id = '" + id + "'";
  return db.query(sql);
}

// Cryptographic Failures (OWASP A04:2025)
function hashPassword(password) {
  return crypto.createHash("md5").update(password).digest("hex");
}
