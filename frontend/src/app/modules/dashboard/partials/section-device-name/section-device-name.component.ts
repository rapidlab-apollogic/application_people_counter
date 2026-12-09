import { Component, Input } from '@angular/core';
import { RestGeneralInfo } from '../../../../interfaces/rest-general-info';

@Component({
    selector: 'app-section-device-name',
    templateUrl: './section-device-name.component.html',
    styleUrls: ['./section-device-name.component.scss']
})
export class SectionDeviceNameComponent {

    @Input() generalInfo: RestGeneralInfo | undefined = {};

    get showName() {
        let name = '';
        if (this.generalInfo?.address) {
            name += this.generalInfo.address;
        }
        if (this.generalInfo?.counter) {
            name += ' / Counting';
        }
        if (this.generalInfo?.fever) {
            name += ' / Temp';
        }
        return name
    }

    constructor() {
    }
}
