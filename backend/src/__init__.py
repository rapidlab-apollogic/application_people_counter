from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from flask_socketio import SocketIO

import redis

from src.config import DevelopmentConfig

app = Flask(__name__)
app.config.from_object(DevelopmentConfig)

CORS(app, resources={"/api/*": {"origins":"*"}})

JWTManager(app)

sio = SocketIO(app, engineio_logger=False, cors_allowed_origins="*", async_mode="gevent")

red = redis.Redis()

with app.app_context():
    try:
        from src.routes import bp
        from src.streamers import SummaryStreamer, VideoStreamer   

        app.register_blueprint(bp)
        SummaryStreamer()
        VideoStreamer()

    except Exception as e:
        app.logger.error('ERROR: %s', e)
        exit(1)

