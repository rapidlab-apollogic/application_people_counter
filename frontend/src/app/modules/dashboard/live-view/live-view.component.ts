import { Component } from '@angular/core';
import { ApiService } from '../../../services/api.service';
import { take } from 'rxjs';
import { RestGeneralInfo } from '../../../interfaces/rest-general-info';

@Component({
    selector: 'app-live-view',
    templateUrl: './live-view.component.html',
    styleUrls: ['./live-view.component.scss']
})
export class LiveViewComponent {

    generalInfo: RestGeneralInfo = {};

    constructor(private apiService: ApiService) {
    }

    ngOnInit() {
        this.fetchGeneralInfo();
    }

    fetchGeneralInfo() {
        this.apiService.getGeneralInfo().pipe(take(1)).subscribe((response: RestGeneralInfo) => {
            this.generalInfo = response;
        })
    }

    get currentTime() {
        return new Date();
    }
}
