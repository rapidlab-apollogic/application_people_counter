import { Component, Input } from '@angular/core';
import { DeviceSettingEnum } from 'src/app/modules/shared/enums/device-setting.enum';
import { DeviceSettingsService } from '../../../../services/device-settings.service';
import { ApiService } from '../../../../services/api.service';
import { take } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { MeridiemEnum } from '../../../shared/enums/meridiem.enum';

@Component({
    selector: 'app-section-reset',
    templateUrl: './section-reset.component.html',
    styleUrls: ['./section-reset.component.scss', '../../settings/scss/common.scss']
})
export class SectionResetComponent {

    @Input() autoReset = false;
    @Input() set resetTime(val: string) {
        if (val && val.match(this.resetTimeRegex)?.length === 4) {
            this.resetHour = val.match(this.resetTimeRegex)![1];
            this.resetMinutes = val.match(this.resetTimeRegex)![2];
            this.resetMeridiem = val.match(this.resetTimeRegex)![3] as MeridiemEnum;
        }
    }
    DeviceSettingEnum = DeviceSettingEnum;
    isResetting = false;
    resetHour = '11';
    resetMinutes = '59';
    resetMeridiem: MeridiemEnum = MeridiemEnum.AM;
    MeridiemEnum = MeridiemEnum;
    resetTimeRegex = /^([0-1]?[0-9]{1}):([0-5]?[0-9]{1})(AM|PM)$/;

    constructor(public deviceSettingsService: DeviceSettingsService,
                private api: ApiService,
                private toastr: ToastrService) {
    }

    resetCounter() {
        if (this.isResetting) {
            return;
        }
        this.isResetting = true;
        this.api.resetCounter().pipe(take(1)).subscribe({
            next: () => {
                this.toastr.success('Counter has been reset');
                this.isResetting = false;
            },
            error: () => {
                this.toastr.error('Error occurred while resetting counter');
                this.isResetting = false;
            }
        });
    }

    updateResetTime() {
        const resetTime = `${this.resetHour}:${this.resetMinutes}${this.resetMeridiem}`;
        if (this.resetTimeRegex.test(resetTime)) {
            this.deviceSettingsService.emitChange(resetTime, DeviceSettingEnum.resetTime);
        }
    }

}
