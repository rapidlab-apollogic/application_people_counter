import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { LoginComponent } from '../../../auth/login/login.component';
import { Router } from '@angular/router';
import { NotificationType } from '../../enums/notification-type';
import { NotificationData } from '../../interfaces/notification-data';

@Component({
    selector: 'app-notification',
    templateUrl: './notification.component.html',
    styleUrls: ['./notification.component.scss']
})
export class NotificationComponent {

    NotificationType = NotificationType;

    constructor(public dialogRef: MatDialogRef<LoginComponent>,
                @Inject(MAT_DIALOG_DATA) public data: NotificationData,
                private router : Router) {
    }

    onClick() {
        this.dialogRef.close();
    }

    markAsReadAction() {
        this.onClick();
    }

    photoArchiveAction() {
        this.onClick();
        this.router.navigate(['archive']);
    }

}
