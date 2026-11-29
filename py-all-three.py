# Example: all three project vulnerability categories in one Python file.
import hashlib

# Security Misconfiguration (OWASP A02:2025)
DEBUG = True

# Injection (OWASP A05:2025)
def find_user(db, request):
    user_id = request.args.get("id")
    sql = "SELECT * FROM users WHERE id = '" + user_id + "'"
    return db.execute(sql)

# Cryptographic Failures (OWASP A04:2025)
def hash_password(password):
    return hashlib.md5(password.encode()).hexdigest()
