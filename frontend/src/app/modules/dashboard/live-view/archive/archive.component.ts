import { Component } from '@angular/core';
import { ApiService } from '../../../../services/api.service';

@Component({
    selector: 'app-archive',
    templateUrl: './archive.component.html',
    styleUrls: ['./archive.component.scss']
})
export class ArchiveComponent {

    imageCollection$ = this.apiService.fetchArchiveCollection();

    constructor(private apiService: ApiService) {
    }

}
