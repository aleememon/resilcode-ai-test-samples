# Example: SQL injection (OWASP A05:2025 - Injection)
def find_user(db, request):
    user_id = request.args.get("id")
    sql = "SELECT * FROM users WHERE id = '" + user_id + "'"
    return db.execute(sql)
