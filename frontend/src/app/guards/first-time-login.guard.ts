import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { catchError, map, Observable, take, of } from 'rxjs';
import { ApiService } from '../services/api.service';

@Injectable({
    providedIn: 'root'
})
export class FirstTimeLoginGuard implements CanActivate {

    constructor(private apiService: ApiService,
                private router: Router) {
    }

    canActivate(
        route: ActivatedRouteSnapshot,
        state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
        return this.apiService.isFirstTimeLogin().pipe(take(1),
            map(response => {
                if (response?.first_login) {
                    return this.router.createUrlTree(['/update-password']);
                } else {
                    return true;
                }
            }),
            catchError(() => {
                return of(true);
            })
        );
    }

}
