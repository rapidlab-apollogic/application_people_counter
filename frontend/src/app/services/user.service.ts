import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Subject, take } from 'rxjs';
import { Router } from '@angular/router';
import { RestCredentials } from '../interfaces/rest-credentials';
import { ToastrService } from 'ngx-toastr';

@Injectable({
    providedIn: 'root'
})
export class UserService {

    private _userLoginLogout = new Subject();
    userLoginLogout$ = this._userLoginLogout.asObservable();

    constructor(private apiService: ApiService,
                private router: Router,
                private toastr: ToastrService) {
    }

    getUserToken(): string {
        return localStorage.getItem('token') || '';
    }

    setUserToken(token: string): void {
        if (token) {
            localStorage.setItem('token', token);
        }
    }

    removeUserToken(): void {
        localStorage.removeItem('token');
    }

    loginUser(credentials: RestCredentials, isFirstTime = false) {
        return this.apiService.login(credentials, isFirstTime).pipe(take(1)).subscribe({
            next: (response) => {
                if (response.access_token) {
                    this.setUserToken(response.access_token);
                    this._userLoginLogout.next('login');
                    this.router.navigate(['dashboard', 'live-view']).then();
                }
            },
            error: () => {
                const currentUrl = window.location.href;
                if (currentUrl.includes('/login') || currentUrl.includes('/change-password')) {
                    this.toastr.info('Provided password is incorrect.');
                    this._userLoginLogout.next('logout');
                } else {
                    this.router.navigate(['/']).then();
                }
            }
        });
    }

    logoutUser() {
        this.logoutFromLocalApp();
        this.apiService.logout().pipe(take(1)).subscribe();
    }

    private logoutFromLocalApp() {
        this.removeUserToken();
        this._userLoginLogout.next('logout');
        this.router.navigate(['login']).then();
    }
}
