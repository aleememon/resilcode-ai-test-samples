// Example: SQL injection (OWASP A05:2025 - Injection)
function findUser(db, req, res) {
  const id = req.query.id;
  const sql = "SELECT * FROM users WHERE id = '" + id + "'";
  return db.query(sql);
}
