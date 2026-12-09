<p float="left">
  <a href="https://rapidlab.io/" target="_blank"><img src="https://rapidlab.io/wp-content/uploads/2023/12/logo_rapidlab.svg" width="160" alt="Rapidlab logo"></a>
</p>

# 🛠 People Counter Application

A web application for configuring and monitoring the Thermal People Counter edge device. It runs on the device itself
(NVIDIA Jetson Nano) and gives the operator a browser dashboard with:

- a live thermal camera preview from the people counter and fever detection modules,
- live counts of people who entered, left and are currently inside,
- notifications when the occupancy limit is exceeded or elevated body temperature is detected,
- an archive of images captured by the fever detector,
- device settings: counting line mode and position, scheduled counter reset, archive retention, occupancy limit,
  password management and software update status.

> **Disclaimer:** This repository is the user application of the [Thermal People Counter](https://github.com/rapidlab-apollogic/thermal_people_counter) project.
> It does not perform detection itself. It reads the counter state and camera frames that the
> [Thermal People Counter](https://github.com/rapidlab-apollogic/thermal_people_counter) and
> [Thermal Fever People Detection](https://github.com/rapidlab-apollogic/thermal_fever_people_counter) services publish to a local Redis
> instance, and writes the settings back to it.

The backend is a [Flask](https://flask.palletsprojects.com/) API with [Socket.IO](https://flask-socketio.readthedocs.io/)
streaming, served by Gunicorn. The frontend is an [Angular](https://angular.dev/) 14 single-page application that the
backend serves as static files.

## 🇪🇺 Funding

This software is a result of the R&D project *"Universal IoT device for counting people and monitoring body temperature
in public transport and buildings using Edge AI"* co-financed by
the European Union from the European Regional Development Fund, as part of a programme of the National Centre for Research
and Development (NCBR).

Raw measurement data from the sensor comparison study carried out in the project are openly available on the Polish open
data portal: [dane.gov.pl](https://dane.gov.pl/pl/dataset/4701,wykrywanie-osob-z-pomiarem-temperatury).

> Projekt współfinansowany ze środków Unii Europejskiej w ramach Europejskiego Funduszu Rozwoju Regionalnego,
> Program Operacyjny Inteligentny Rozwój 2014–2020. Tytuł projektu: „Uniwersalne urządzenie IoT zliczające osoby
> oraz monitorujące temperaturę ciała w środkach transportu publicznego i budynkach z wykorzystaniem Edge AI”.

## 🗂 Repository Structure

- `backend/`: Flask application: REST API, Socket.IO streamers and the systemd service file.
- `backend/src/data_handlers/`: Request handlers for user authentication and device data/settings.
- `backend/src/streamers/`: Background threads that push counter summaries and camera frames to the browser.
- `frontend/`: Angular source code of the dashboard.
- `LICENSE`: Specifies the open-source license under which the project is released.

```
application_people_counter/
│
├── backend/
│   ├── main.py
│   ├── application.service
│   ├── requirements.txt
│   └── src/
│       ├── config/
│       ├── data_handlers/
│       ├── streamers/
│       ├── utils/
│       └── routes.py
│
├── frontend/
│   ├── package.json
│   ├── angular.json
│   └── src/
│
├── LICENSE
└── README.md
```

## 🔧 Prerequirements

The application is meant to run on the same device as the
[Thermal People Counter](https://github.com/rapidlab-apollogic/thermal_people_counter), which must already be installed
and running together with a local Redis server. The backend was run with Python 3.6, the default version on Jetson Nano.

To build the frontend you need Node.js and npm. You can build it on a development machine and copy the result to the device.

## ➕ Usage

After start-up, open `http://<device-ip>:5000` in a browser on the same network. On the first visit you are asked to set
an admin password. Passwords must be 8–20 characters long and contain upper- and lowercase letters, a digit and a symbol.
The password is stored in Redis as a bcrypt hash.

The application talks to the detection services only through Redis:

| Redis key / channel | Type | Purpose |
|---|---|---|
| `counter` | hash | `entered`, `left`, `clear`: counter state written by the people counter. |
| `settings` | hash | `oneLine`, `linePosition`, `autoReset`, `resetTime`, `refresh`, `keepArchiveTime`, `scheduler`, plus `password` and `first_login`. |
| `general` | hash | `address`, `counter`, `limit`, `start`: general device information and the occupancy limit. |
| `software_update` | hash | `updateAvailable`, `currentVersion`, `newVersion`, `lastUpdateDate`, `lastUpdateTime`. |
| `notification` | list | Notification messages (JSON) shown in the dashboard. |
| `token` | string | The currently valid session token. |
| `stream_counter`, `stream_fever` | pub/sub | JPEG frames from the people counter and fever detector. |
| `update_counter`, `update_fever`, `complete_reset` | pub/sub | Published by the application after settings change or counter reset. |

Images shown in the archive are read from `backend/dist/frontend/assets/mock-img/` and must be named
`<prefix>_<unix timestamp>.png`.

## 🔧 Installation

Before you start, initialize the Redis keys that the application reads. In addition to the keys described in the
[Thermal People Counter](https://github.com/rapidlab-apollogic/thermal_people_counter#-installation) installation, run:

```
redis-cli
hset settings first_login 1 refresh 5 keepArchiveTime 7 scheduler 0 autoReset 0 resetTime 00:00
hset counter clear 0
hset general address 0.0.0.0 counter 1 start 00:00
hset software_update updateAvailable 0 currentVersion 1.0.0 newVersion "" lastUpdateDate "" lastUpdateTime ""
```

Then build the frontend and copy it into the backend directory:

```
cd frontend
npm install
npm run build -- --configuration production
mkdir -p ../backend/dist
cp -r dist/frontend ../backend/dist/
```

Next, create a Python environment on the device and install the backend dependencies:

```
cd backend
python3 -m venv venv
source venv/bin/activate
pip3 install -r requirements.txt
```

For a quick test, start the server with `python3 main.py`. To start it automatically after each reboot, install it as
a system service. Before copying `backend/application.service`, replace the `/path/to/...` placeholders with the
backend directory and the virtual environment on your device.

```
sudo cp ./backend/application.service /etc/systemd/system
sudo systemctl daemon-reload
sudo systemctl enable application
sudo systemctl start application.service
```

### Frontend development

`npm start` serves the dashboard at `http://localhost:4200` and forwards API calls to the backend set in
`frontend/proxy-conf.json` and `frontend/src/environments/environment.ts` (`http://localhost:5000` by default).
To develop against a device on your network, change these to the device address.

## 📄 License

As part of the [Thermal People Counter](https://github.com/rapidlab-apollogic/thermal_people_counter) project, this
repository is released under the **GNU AGPL-3.0 License**. Details are available in the [LICENSE](LICENSE) file.

## 📮 Contact Us

For bugs or feature suggestions regarding the application, please open an issue via [GitHub Issues](https://github.com/rapidlab-apollogic/application_people_counter/issues).
