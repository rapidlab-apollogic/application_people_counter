import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../../../services/api.service';
import { EMPTY, take } from 'rxjs';
import { Software } from '../../../../shared/interfaces/software';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
    selector: 'app-software',
    templateUrl: './software.component.html',
    styleUrls: ['./software.component.scss']
})
export class SoftwareComponent implements OnInit {

    updateAvailable = false;
    currentVersion = 'N/A';
    newVersion = 'N/A';
    lastUpdateDate = 'N/A';
    lastUpdateTime = 'N/A'
    isUpdatingSoftware = false;

    constructor(private api: ApiService,
                private router: Router,
                private toastr: ToastrService) {
    }

    ngOnInit() {
        this.checkSoftwareUpdates()
    }

    private checkSoftwareUpdates() {
        this.api.checkSoftwareUpdate().pipe(take(1)).subscribe({
            next: (response: Software) => {
                this.updateAvailable = response.updateAvailable || false;
                this.currentVersion = response.currentVersion || 'N/A';
                this.newVersion = response.newVersion || 'N/A';
                this.lastUpdateDate = response.lastUpdateDate || 'N/A';
                this.lastUpdateTime = response.lastUpdateTime || 'N/A';
            }
        });
    }

    runSoftwareUpdate() {
        this.isUpdatingSoftware = true;
        this.api.runSoftwareUpdate().pipe(take(1)).subscribe({
            next: () => {
                this.isUpdatingSoftware = false;
                this.router.navigate(['setting', 'under-maintenance']).then(()=>EMPTY);
            },
            error: () => {
                this.isUpdatingSoftware = false;
                this.toastr.error('Something went wrong. Try again later.')
            },
        })
    }
}
