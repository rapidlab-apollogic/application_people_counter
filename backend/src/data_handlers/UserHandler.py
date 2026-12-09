import bcrypt
from flask import jsonify, request
from flask_jwt_extended import create_access_token
from src import red
from src.utils import pwd_validator

class UserHandler:

    def login(self):

        if request.method == "GET":
            # Checks if it's first login
            # If so - FE redirects to password creation page

            first_login = red.hget("settings", "first_login")
            first_login = bool(int(first_login)) # bytes -> int -> bool; e.g. b'0' -> 0 -> False
            return jsonify({"first_login":first_login}), 200
        
        elif request.method == "POST":
            # Login based on provided password

            data = request.get_json(force=True)
            password = data["password"].encode("utf-8")
            password_hashed = red.hget("settings", "password")

            match = bcrypt.checkpw(password, password_hashed)

            if not match:
                return jsonify({"msg":"Wrong password"}), 401
            else:
                access_token = create_access_token(identity="default")
                red.set("token", access_token)
                return jsonify(access_token=access_token), 200
            

    def logout(self):
        red.delete("token")
        return jsonify({"msg":"Successfully logged out"}), 200
    

    def update_password(self):
        # Checks if it's first login
        # Sets up a new password for first login or after button reset

        first_login = red.hget("settings", "first_login")

        if not int(first_login):
            return jsonify({"msg":"Resource already exists"}), 409
        
        data = request.get_json(force=True)
        password = data["password"]
        password_confirm = data["confirmPassword"]

        if not pwd_validator.validate(password):
            return jsonify({"msg":"Validation error"}), 401
        if not password == password_confirm:
            return jsonify({"msg":"Passwords do not match"}), 401

        password_hashed = bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt())
        data_redis = {"password": password_hashed, "first_login":0}

        access_token = create_access_token(identity="default")

        red.hset("settings", mapping=data_redis)
        red.set("token", access_token)
        return jsonify(access_token=access_token), 200
    

    def change_password(self):
        # Changes password for logged in user

        data = request.get_json(force=True)
        password = data["newPassword"]
        password_confirm = data["confirmPassword"]
        password_current = data["currentPassword"]
        password_redis = red.hget("settings", "password")

        if not pwd_validator.validate(password):
            return jsonify({"msg":"Validation error"}), 401
        if not password == password_confirm:
            return jsonify({"msg":"Passwords do not match"}), 401
        if not bcrypt.checkpw(password_current.encode("utf-8"), password_redis):
            return jsonify({"msg":"Wrong current password"}), 401
        
        password_hashed = bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt())
        red.hset("settings", "password", password_hashed)
        return jsonify({"msg":"Password changed"}), 200