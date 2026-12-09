import { Component } from '@angular/core';
import { SocketService } from './services/socket.service';
import { UserService } from './services/user.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss']
})
export class AppComponent {

    constructor(private socketService: SocketService,
                private userService: UserService) {
        this.connectToSockets();
    }

    connectToSockets() {
        if (this.userService.getUserToken()) {
            this.socketService.connect();
        }
    }
}
