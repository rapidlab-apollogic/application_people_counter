import glob
import os
import pickle
import time
import base64
from datetime import datetime

import cv2
import numpy as np
from flask import request, jsonify
from src import red

ARCHIVE_DIR = os.path.join(os.path.dirname(__file__), "..", "..", "dist", "frontend", "assets", "mock-img")


class DataHandler:

    def get_general_data(self):
        # Returns basic information to live-view page

        data = red.hmget("general",
                         "address",
                         "counter",
                         "limit",
                         "start")
        
        address = data[0].decode("utf-8")
        counter = bool(int(data[1])) # bytes -> int -> bool; e.g. b'0' -> 0 -> False
        limit = int(data[2]) if type(data[2]) == bytes else data[2]
        start = data[3].decode("utf-8")

        data = {"address":address, 
                "counter":counter,
                "limit":limit, 
                "start":start}
        
        return jsonify(data), 200
    

    def set_limit(self):
        # Gets/sets limit of people

        if request.method == "GET":
            limit = red.hget("general", "limit")
            limit = int(limit)
            return jsonify({"limit":limit}), 200
          
        elif request.method == "POST":        
            data = request.get_json(force=True)
            limit = data["limit"]
            red.hset("general", "limit", limit)
            return jsonify({"msg":"People limit updated"}), 200
    
    def counter_reset(self):
        red.hset("counter", mapping={"entered":0, "left":0})
        red.publish("update_counter", 1)
        red.publish("complete_reset", 1)
        return jsonify({"msg":"Counter reset successfully"}), 200
    

    def archive(self):
        # Returns archive photos (file path) with timestamp of its registration

        archive_list = []
        files = glob.glob(os.path.join(ARCHIVE_DIR, "*.png"))

        for file in files:
            timestamp = file.split('/')[-1]
            timestamp = timestamp.split('.')[0]
            timestamp = timestamp.split('_')[1]
            a = {"timestamp":int(timestamp), "srcPath":file.split('frontend/')[1]} # spliting based on static path
            archive_list.append(a)
        return jsonify(archive_list), 200
    

    def settings(self):
        # Gets/sets settings 

        if request.method == "GET":
            data = red.hmget("settings",
                             "oneLine",
                             "linePosition",
                             "refresh",
                             "keepArchiveTime",
                             "showLastImagesNumber",
                             "scheduler",
                             "autoReset",
                             "resetTime"
                             )


            ### People counting ###
            one_line = bool(int(data[0])) # bytes -> int -> bool; e.g. b'0' -> 0 -> False
            line_position = data[1].decode("utf-8") # NoneType cannot be casted to int; used string instead
            auto_reset = bool(int(data[6]))
            reset_time = data[7].decode("utf-8")

            ### Fever detection ###
            refresh = int(data[2])
            archive_time = int(data[3])

            ### Advanced ###
            scheduler = int(data[5])


            # NOTE: Despite adding arg for ignoring 'subscribe' message it's received as 'None' anyway
            #       This means that get_message() method is required to be called twice
            pubsub = red.pubsub(ignore_subscribe_messages=True)
            pubsub.subscribe("stream_counter")
            message = pubsub.get_message(timeout=1) # None message
            message = pubsub.get_message(timeout=1)


            if message == None: # None when nothing has been published - generates default (black) image
                image = np.zeros((120, 160), dtype=np.uint8)
                _, image = cv2.imencode('.jpg', image)
            else:
                image = np.frombuffer(message["data"], dtype=np.uint8)
            
            image_base64 = base64.b64encode(image).decode("utf-8")
            

            settings = {"oneLine":one_line,
                        "linePosition":line_position,
                        "refresh":refresh,
                        "image":image_base64,
                        "keepArchiveTime":archive_time,
                        "scheduler": scheduler,
                        "autoReset":auto_reset,
                        "resetTime":reset_time
                        }
            return jsonify(settings), 200

        elif request.method == "PATCH":
            data = request.get_json(force=True)

            data_redis = {}
            for key, value in data.items():
                value = int(value) if type(value) == bool else value

                if key == "autoReset":
                    value = 1 if value == 0 else 0

                data_redis[key] = value

            red.hset("settings", mapping=data_redis)
            red.publish("update_counter", 1)
            red.publish("update_fever", 1)
            return jsonify({"msg":"Settings updated"}), 200


    def software_update(self):
        if request.method == "GET":
            # check if update is available
            # function to check if available HERE
            data = red.hmget("software_update",
                             "updateAvailable",
                             "currentVersion",
                             "newVersion",
                             "lastUpdateDate",
                             "lastUpdateTime"
                             )
            update_available = bool(int(data[0]))
            current_version = data[1].decode("utf-8")
            new_version = data[2].decode("utf-8")
            last_update_date = data[3].decode("utf-8")
            last_update_time = data[4].decode("utf-8")

            update = {
                "updateAvailable":update_available,
                "currentVersion":current_version,
                "newVersion":new_version,
                "lastUpdateDate":last_update_date,
                "lastUpdateTime":last_update_time
            }

            return jsonify(update), 200
        
        elif request.method == "PATCH":
            today_date = datetime.now().date()
            today_date = today_date.strftime("%d.%m.%Y")

            today_time = datetime.now().time()
            today_time = today_time.strftime("%I:%M %p")

            version = red.hget("software_update", "newVersion").decode("utf-8")

            data = {
                "lastUpdateDate":today_date,
                "lastUpdateTime":today_time,
                "currentVersion":version,
                "newVersion":"",
                "updateAvailable":0
                }

            red.hset("software_update", mapping=data)
            red.delete("token")
            # triggering update HERE
            return jsonify({"msg":"Updating..."}), 200
