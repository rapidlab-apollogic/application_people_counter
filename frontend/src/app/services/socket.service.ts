import { Injectable } from '@angular/core';
import { io } from 'socket.io-client';
import { Subject } from 'rxjs';
import { environment } from '../../environments/environment';
import { UserService } from './user.service';
import { RestSummaryData } from '../interfaces/rest-summary-data';
import { SocketIoEvents } from '../modules/shared/enums/socket-io-events';
import { NotificationService } from './notification.service';
import { NotificationType } from '../modules/shared/enums/notification-type';
import { NotificationData } from '../modules/shared/interfaces/notification-data';

@Injectable({
    providedIn: 'root'
})
export class SocketService {

    private socket: any;
    reconnectionDelayMax = 10000;

    private _summaryStream$ = new Subject<RestSummaryData>();
    private _feverStream$ = new Subject();
    private _counterStream$ = new Subject();

    summaryStream$ = this._summaryStream$.asObservable();
    feverStream$ = this._feverStream$.asObservable();
    counterStream$ = this._counterStream$.asObservable();

    constructor(private userService: UserService,
                private notificationService: NotificationService) {
        this.connectDisconnect();
    }

    connectDisconnect() {
        this.userService.userLoginLogout$.subscribe((action) => {
            if (action === 'login') {
                this.connect();
            }
            if (action === 'logout') {
                this.disconnect();
            }
        });
    }

    connect() {
        if (!this.socket?.connected) {
            this.socket = io(environment.socketUrl, this.opts());
            this.subscribeToCommonEvents();
        }
    }

    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
        }
    }

    saveLastMessage(channel: string, data: any) {
        if (!data) {
            return;
        }
        let dataToSave = data;
        if (typeof data !== 'string') {
            dataToSave = JSON.stringify(data);
        }
        localStorage.setItem(channel, dataToSave);
    }

    getLastMessage(channel: SocketIoEvents): any {
        const data = localStorage.getItem(channel);
        if (data === null) {
            return null;
        }
        if (SocketService.isJSON(data)) {
            return JSON.parse(data);
        }
        return data;
    }

    private subscribeToCommonEvents() {
        this.socket.off();

        this.socket.on(SocketIoEvents.CONNECT, () => {
            window.console.log('Opened connection to socket.io server');
        });

        this.socket.on(SocketIoEvents.DISCONNECT, (err: any) => {
            window.console.log('Closed connection to socket.io server', err);
        });

        this.socket.on(SocketIoEvents.CONNECT_ERROR, (err: any) => {
            window.console.error(err);

            if (err.message === 'xhr poll error') {
                window.console.log('Closing socket connection as some error occurred on BE side.');
                this.disconnect();
            }
        });

        this.socket.on(SocketIoEvents.SUMMARY, (data: any) => {
            this._summaryStream$.next(data);
            this.saveLastMessage(SocketIoEvents.SUMMARY, data);
            this.checkAndOpenSpecificDialog(data);
        });

        this.socket.on(SocketIoEvents.STREAM_FEVER, (data: any) => {
            this._feverStream$.next(data);
            this.saveLastMessage(SocketIoEvents.STREAM_FEVER, data);
        });

        this.socket.on(SocketIoEvents.STREAM_COUNTER, (data: any) => {
            this._counterStream$.next(data);
            this.saveLastMessage(SocketIoEvents.STREAM_COUNTER, data);
        });

    }

    private opts() {
        return {
            transports: ['polling', 'websocket'],
            reconnectionDelayMax: this.reconnectionDelayMax,
            extraHeaders: {
                'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
            },
        }
    }

    private static isJSON(str: string) {
        try {
            JSON.parse(str);
        } catch (e) {
            return false;
        }
        return true;
    }

    private checkAndOpenSpecificDialog(data: any) {
        if (data?.notification && Object.keys(data.notification).length) {
            this.openDialog(data.notification.type, data.notification);
        }
    }

    private openDialog(type: NotificationType, notificationData: NotificationData) {
        this.notificationService.openDialog(type, notificationData);
    }

}
