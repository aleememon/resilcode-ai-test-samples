// Example: weak hashing (OWASP A04:2025 - Cryptographic Failures)
const crypto = require("crypto");

function hashPassword(password) {
  return crypto.createHash("md5").update(password).digest("hex");
}
