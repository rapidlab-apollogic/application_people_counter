import { Component, Input } from '@angular/core';
import { DeviceSettingsService } from '../../../../services/device-settings.service';
import { DeviceSettingEnum } from '../../../shared/enums/device-setting.enum';

@Component({
    selector: 'app-section-temperature-measurement',
    templateUrl: './section-temperature-measurement.component.html',
    styleUrls: ['./section-temperature-measurement.component.scss', '../../settings/scss/common.scss']
})
export class SectionTemperatureMeasurementComponent {

    @Input() refresh = 15;
    @Input() keepArchiveTime = 1;
    @Input() showLastImagesNumber = 10;
    DeviceSettingEnum = DeviceSettingEnum;

    constructor(public deviceSettingsService: DeviceSettingsService) {
    }
}
