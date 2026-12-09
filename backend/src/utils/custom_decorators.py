from functools import wraps
from flask import request
from src import red

def auth(f):
    @wraps(f)
    def decorator(*args, **kwargs):


        token = request.headers.get("Authorization").split()[-1]
        token_encoded = token.encode("utf-8")
        token_redis = red.get("token")

        if token_encoded != token_redis:
            return {"msg": "Signature verification failed"}, 403

        return f(*args, **kwargs)

    return decorator
