import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, Validators } from '@angular/forms';
import { ApiService } from '../../../../../services/api.service';
import { take } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

@Component({
    selector: 'app-limits',
    templateUrl: './limits.component.html',
    styleUrls: ['./limits.component.scss']
})
export class LimitsComponent implements OnInit {

    limitControl = new FormControl(null,[
        Validators.required,
        Validators.pattern("^[0-9]*$"),
        Validators.min(0),
        Validators.max(999999999)
    ]);
    sendingRequest = false;

    get showValidationMessage(): boolean {
        return this.limitControl?.errors &&
            (this.limitControl.dirty || this.limitControl.touched) &&
            (this.limitControl.errors['required'] ||
            this.limitControl.errors['pattern'] ||
            this.limitControl.errors['min'] ||
            this.limitControl.errors['max']);
    }

    constructor(private router: Router,
                private apiService: ApiService,
                private toastr: ToastrService
    ) {
    }

    ngOnInit() {
        this.fetchPeopleLimit();
    }

    fetchPeopleLimit() {
        this.apiService.getPeopleLimit().pipe(take(1)).subscribe((result) => {
            if (result.limit) {
                this.limitControl.patchValue(result.limit);
            }
        });
    }

    submit() {
        this.limitControl.markAsTouched();
        if (this.limitControl.invalid || !this.limitControl.value || isNaN(+this.limitControl.value)) {
            return;
        }
        this.sendingRequest = true;
        this.apiService.setPeopleLimit(this.limitControl.value).pipe(take(1)).subscribe({
            next: () => {
                this.toastr.success('Counter limit updated');
                this.sendingRequest = false;
            },
            error: () => {
                this.toastr.error('Error occurred. Try again later.');
                this.sendingRequest = false;
            }
        });
    }

    cancel() {
        this.router.navigate(['dashboard', 'settings']).then();
    }
}
