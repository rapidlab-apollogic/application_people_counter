import threading
import pickle
import base64
import numpy as np
from src import red, sio


class VideoStreamer(threading.Thread):
    def __init__(self):
        super(VideoStreamer, self).__init__()
        self.daemon = True
        self.start()

    def run(self):
        # Note: Despite adding arg for ignoring 'subscribe' message it's received as 'None' anyway
        #       This means that get_message() method is required to be called twice
        
        pubsub = red.pubsub(ignore_subscribe_messages=True)
        pubsub.subscribe("stream_counter", "stream_fever")

        while True:
            message = pubsub.get_message(timeout=1)
            if message:
                channel = message["channel"].decode("utf-8")
                image = np.frombuffer(message["data"], dtype=np.uint8)
                image_base64 = base64.b64encode(image).decode("utf-8")
                sio.emit(channel, image_base64)

            sio.sleep(0.001)
