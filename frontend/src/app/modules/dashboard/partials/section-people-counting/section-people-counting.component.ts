import { Component, Input } from '@angular/core';
import { DeviceSettingEnum } from '../../../shared/enums/device-setting.enum';
import { DeviceSettingsService } from '../../../../services/device-settings.service';

@Component({
    selector: 'app-section-people-counting',
    templateUrl: './section-people-counting.component.html',
    styleUrls: ['./section-people-counting.component.scss', '../../settings/scss/common.scss']
})
export class SectionPeopleCountingComponent {

    @Input() image = '';
    @Input() isOneLineSelected = true;
    @Input() linePosition = 100;
    DeviceSettingEnum = DeviceSettingEnum;

    constructor(public deviceSettingsService: DeviceSettingsService) {
    }
}
