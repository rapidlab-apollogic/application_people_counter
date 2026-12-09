import { Component, OnDestroy, OnInit } from '@angular/core';
import { ApiService } from '../../../../../services/api.service';
import { DeviceSettings } from '../../../../shared/interfaces/device-settings';
import { debounceTime, distinctUntilChanged, Observable, Subscription, take } from 'rxjs';
import { DeviceSettingsService } from '../../../../../services/device-settings.service';
import { ToastrService } from 'ngx-toastr';

@Component({
    selector: 'app-device',
    templateUrl: './device.component.html',
    styleUrls: ['./device.component.scss']
})
export class DeviceComponent implements OnInit, OnDestroy {

    deviceSettings$: Observable<DeviceSettings> | undefined;
    subscription = new Subscription();

    constructor(private apiService: ApiService,
                private deviceSettingsService: DeviceSettingsService,
                private toastr: ToastrService
    ) {
    }

    ngOnInit() {
        this.deviceSettings$ = this.apiService.getAllSettings();
        this.subscribeToSettingsChanges();
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }

    subscribeToSettingsChanges() {
        this.subscription.add(
            this.deviceSettingsService.updateObservable$.pipe(
                debounceTime(500),
                distinctUntilChanged()
            ).subscribe((newSettingDevice) => {
                this.apiService.updateSetting(newSettingDevice).pipe(take(1)).subscribe({
                    next: () => {
                        this.toastr.success('Updated settings!');
                    },
                    error: () => {
                        this.toastr.error('Error occurred!');
                    }
                });
            })
        );
    }
}
