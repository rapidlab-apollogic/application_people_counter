import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
    selector: 'app-go-back',
    templateUrl: './go-back.component.html',
    styleUrls: ['./go-back.component.scss']
})
export class GoBackComponent {

    @Input() to = 'settings';
    @Input() label = 'settings';

    constructor(private router: Router) {
    }

    goBack() {
        if (this.to === 'settings') {
            this.router.navigate(['dashboard', 'settings']).then();
        } else {
            this.router.navigate([this.to]).then();
        }
    }

}
