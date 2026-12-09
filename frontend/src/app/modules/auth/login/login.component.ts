import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { UserService } from '../../../services/user.service';
import { RestCredentials } from '../../../interfaces/rest-credentials';
import { Subscription } from 'rxjs';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit, OnDestroy{

    password = new FormControl('', [Validators.required]);
    loggingIn = false;
    subscription = new Subscription();

    constructor(private userService: UserService) {
    }

    ngOnInit() {
        this.subscription.add(
            this.userService.userLoginLogout$.subscribe({
                next: () => {
                    this.loggingIn = false;
                }
            })
        );
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }

    submit(e: any) {
        e.preventDefault();
        this.password.markAllAsTouched();
        if (this.password.valid) {
            const credentials: RestCredentials = {
                password: this.password.value + ''
            }
            this.loggingIn = true;
            this.userService.loginUser(credentials);
        }
    }
}
