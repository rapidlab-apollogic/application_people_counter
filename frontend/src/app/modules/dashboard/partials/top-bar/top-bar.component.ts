import { Component } from '@angular/core';
import { UserService } from '../../../../services/user.service';

@Component({
    selector: 'app-top-bar',
    templateUrl: './top-bar.component.html',
    styleUrls: ['./top-bar.component.scss']
})
export class TopBarComponent {

    constructor(private userService: UserService) {
    }

    logout() {
        this.userService.logoutUser();
    }

}
