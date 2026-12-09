import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { DeviceSettingsRest } from '../modules/shared/interfaces/device-settings';
import { DeviceSettingEnum } from '../modules/shared/enums/device-setting.enum';

@Injectable({
    providedIn: 'root'
})
export class DeviceSettingsService {

    private updateSubject = new Subject<DeviceSettingsRest>();
    updateObservable$ = this.updateSubject.asObservable();

    emitChange(value: any, property: DeviceSettingEnum) {
        if (property === DeviceSettingEnum.linePosition) {
            this.updateSubject.next({[property]: (value > 100) ? 100 : (value || 0)});
        } else {
            this.updateSubject.next({[property]:value});
        }
    }
}
