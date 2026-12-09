import threading
import json
from src import red, sio


class SummaryStreamer(threading.Thread):
    def __init__(self):
        super(SummaryStreamer, self).__init__()
        self.daemon = True
        self.start()
        self.entered = 0
        self.left = 0
        self.saved_entered_state = 0
        self.saved_left_state = 0
        self.clear_flag = 0

    def summary(self):
        # Gets counter data stats and notification from Redis list
        data = red.hmget("counter", "entered", "left", "clear")

        if int(data[2]) and int(data[2]) != self.clear_flag:            
            self.saved_entered_state = self.entered
            self.saved_left_state = self.left
            self.clear_flag = 1

        self.clear_flag = int(data[2])

        self.entered = self.saved_entered_state + int(data[0])
        self.left = self.saved_left_state + int(data[1])
        inside = self.entered - self.left
        notification = red.lpop("notification")
        notification = {} if notification == None else json.loads(notification)

        summary = {"entered": self.entered,
                   "left": self.left,
                   "inside": inside,
                   "notification": notification}
        return summary

    def run(self):
        subscriber = red.pubsub()
        subscriber.subscribe("complete_reset", "update_counter")
        subscriber.get_message(timeout=1)
        while True:
            message = subscriber.get_message(timeout=1)
            if message:
                print(message['channel'].decode("utf-8"))
                if message['channel'].decode("utf-8") == 'complete_reset' \
                        and int(message['data']) == 1:
                    self.saved_entered_state = 0
                    self.saved_left_state = 0
                    self.entered = 0
                    self.left = 0
                    red.publish("complete_reset", 0)

            sio.emit("summary", self.summary())
            sio.sleep(1)
