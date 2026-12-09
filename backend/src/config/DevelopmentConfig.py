import secrets


class DevelopmentConfig:

    JWT_SECRET_KEY = secrets.token_urlsafe(16)
    JWT_TOKEN_LOCATION = ["headers"]
    JWT_ACCESS_TOKEN_EXPIRES = False