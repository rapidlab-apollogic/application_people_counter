import { Injectable } from '@angular/core';
import {
    HttpRequest,
    HttpHandler,
    HttpEvent,
    HttpInterceptor, HttpResponse
} from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { UserService } from '../services/user.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

    constructor(private userService: UserService) {
    }

    intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {

        request = request.clone({
            headers: request.headers
                .set('Access-Control-Allow-Origin', '*')

        });

        const token = localStorage.getItem('token') || '';
        if (token) {
            request = request.clone({
                headers: request.headers.set('Authorization', `Bearer ${token}`)
            });
        }

        return next.handle(request).pipe(
            tap({
                next: (event: HttpEvent<unknown>) => {
                    if (event instanceof HttpResponse && event.status === 403) {
                        this.userService.logoutUser();
                    }
                },
                error: (err) => {
                    if ((err.status === 403 || err.status === 422)) {
                        this.userService.logoutUser();
                    }
                }
            })
        );
    }
}
