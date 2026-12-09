import { Component, Input } from '@angular/core';
import { DeviceSettingsService } from '../../../../services/device-settings.service';
import { DeviceSettingEnum } from '../../../shared/enums/device-setting.enum';

@Component({
    selector: 'app-section-advanced',
    templateUrl: './section-advanced.component.html',
    styleUrls: ['./section-advanced.component.scss', '../../settings/scss/common.scss']
})
export class SectionAdvancedComponent {

    @Input() scheduler = 0;
    DeviceSettingEnum = DeviceSettingEnum;

    constructor(public deviceSettingsService: DeviceSettingsService) {
    }
}
