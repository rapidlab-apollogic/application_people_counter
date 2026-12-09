import { Component, Input, OnInit } from '@angular/core';
import { SettingsOption } from '../enum/settings-option';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
    selector: 'app-settings-nav-box',
    templateUrl: './settings-nav-box.component.html',
    styleUrls: ['./settings-nav-box.component.scss']
})
export class SettingsNavBoxComponent implements OnInit {

    @Input() option: SettingsOption = 0;
    @Input() disabled = false;
    title = '';
    imageSrc = '';
    link = '';

    constructor(private router: Router,
                private toastr: ToastrService) {
    }

    ngOnInit(): void {
        switch (this.option) {
            case SettingsOption.update_password:
                this.title = 'Change password';
                this.imageSrc = 'assets/svg/bell.svg';
                this.link = 'change-password';
                break;
            case SettingsOption.people_limit:
                this.title = 'Limit of people';
                this.imageSrc = 'assets/svg/people.svg';
                this.link = 'limit';
                break;
            case SettingsOption.software_update:
                this.title = 'Software update';
                this.imageSrc = 'assets/svg/update.svg';
                this.link = 'update-software';
                break;
            case SettingsOption.device_settings:
                this.title = 'Device setting';
                this.imageSrc = 'assets/svg/spy.svg';
                this.link = 'device-settings';
                break;
        }
    }

    redirectTo() {
        if (this.disabled) {
            this.toastr.info('Coming soon!');
            return;
        }
        this.router.navigate(['setting', this.link]).then(() => {});
    }

}
