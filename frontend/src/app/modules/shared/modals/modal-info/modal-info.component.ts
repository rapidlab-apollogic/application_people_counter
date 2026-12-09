import { Component, Input } from '@angular/core';
import { DialogService } from '../../../../services/dialog.service';

@Component({
    selector: 'app-modal-info',
    templateUrl: './modal-info.component.html',
    styleUrls: ['./modal-info.component.scss']
})
export class ModalInfoComponent {

    @Input() title = '';
    @Input() content = '';

    constructor(public dialogService: DialogService) {
    }
}
