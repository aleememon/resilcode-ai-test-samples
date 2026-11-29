# Example: weak hashing (OWASP A04:2025 - Cryptographic Failures)
import hashlib

def hash_password(password):
    return hashlib.md5(password.encode()).hexdigest()
