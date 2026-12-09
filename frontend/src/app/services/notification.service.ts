import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { NotificationComponent } from '../modules/shared/components/notification/notification.component';
import { NoopScrollStrategy } from '@angular/cdk/overlay';
import { NotificationData } from '../modules/shared/interfaces/notification-data';
import { take } from 'rxjs';
import { NotificationType } from '../modules/shared/enums/notification-type';

@Injectable({
    providedIn: 'root'
})
export class NotificationService {

    position = {
        top: '62px',
        right: '20px',
    };

    constructor(public dialog: MatDialog) {
    }

    openDialog(type: NotificationType, notificationData: NotificationData, position?: any) {
        const panelClass = NotificationService.setNotificationType(type);

        const dialogRef = this.dialog.open(NotificationComponent, {
            position: position || this.position,
            hasBackdrop: false,
            scrollStrategy: new NoopScrollStrategy(),
            panelClass: panelClass,
            data: notificationData
        });

        dialogRef.afterClosed().pipe(take(1)).subscribe(() => {
            if (type) {
                //TODO: implement additional logic if needed
            }
        });
    }

    private static setNotificationType(type: NotificationType): string {
        if (type === NotificationType.info) {
            return 'notification-dialog-info';
        }
        return 'notification-dialog-alert';
    }
}
