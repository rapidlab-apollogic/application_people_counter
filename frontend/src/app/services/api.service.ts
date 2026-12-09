import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RestLoginFirstTime } from '../interfaces/rest-login-first-time';
import { RestCredentials } from '../interfaces/rest-credentials';
import { RestLoggedIn } from '../interfaces/rest-logged-in';
import { ArchiveImage } from '../interfaces/archive-image';
import { environment } from '../../environments/environment';
import { DeviceSettings, DeviceSettingsRest } from '../modules/shared/interfaces/device-settings';
import { Software } from '../modules/shared/interfaces/software';

@Injectable({
    providedIn: 'root'
})
export class ApiService {

    publicBase = environment.basePublic;
    securedBase = environment.baseSecured;

    constructor(private http: HttpClient) {
    }

    /**
     * AUTH ENDPOINTS
     */

    isLoggedIn(): Observable<RestLoggedIn> {
        return this.http.get<RestLoggedIn>(`${this.securedBase}/user/loggedin`);
    }

    isFirstTimeLogin(): Observable<RestLoginFirstTime> {
        return this.http.get<RestLoginFirstTime>(`${this.publicBase}/user/login`);
    }

    login(credentials: RestCredentials, isFirstTime: boolean): Observable<any> {
        let url = `/user/login`;
        if (isFirstTime) {
            url = `/user/update-password`;
        }
        return this.http.post(`${this.publicBase}${url}`, credentials);
    }

    logout(): Observable<any> {
        return this.http.post(`${this.publicBase}/user/logout`, {});
    }

    /**
     * DASHBOARD ENDPOINTS
     */

    getGeneralInfo(): Observable<any> {
        return this.http.get(`${this.securedBase}/general-info`);
    }

    /**
     * SETTINGS ENDPOINTS
     */

    getPeopleLimit(): Observable<any> {
        return this.http.get(`${this.securedBase}/limit`);
    }

    setPeopleLimit(newLimit: string | null): Observable<any> {
        return this.http.post(`${this.securedBase}/limit`, {limit: newLimit});
    }

    getAllSettings(): Observable<DeviceSettings> {
        return this.http.get<DeviceSettings>(`${this.securedBase}/settings`);
    }

    updateSetting(updatedSetting: DeviceSettingsRest) {
        return this.http.patch(`${this.securedBase}/settings`, updatedSetting);
    }

    changeUserPassword(credentials: RestCredentials) {
        return this.http.post(`${this.securedBase}/user/change-password`, credentials);
    }

    resetCounter() {
        return this.http.patch(`${this.securedBase}/counter-reset`, {});
    }

    /**
     * ARCHIVE ENDPOINTS
     */

    fetchArchiveCollection(): Observable<ArchiveImage[]> {
        return this.http.get<ArchiveImage[]>(`${this.securedBase}/archive`);
    }

    /**
     * UPDATE SOFTWARE
     */

    checkSoftwareUpdate(): Observable<Software> {
        return this.http.get<Software>(`${this.securedBase}/software-update`);
    }

    runSoftwareUpdate(): Observable<unknown> {
        return this.http.patch(`${this.securedBase}/software-update`, {});
    }
}
