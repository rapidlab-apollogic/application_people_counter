import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalInfoComponent } from './modals/modal-info/modal-info.component';
import { NotificationComponent } from './components/notification/notification.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { ThresholdImgLinesComponent } from './components/threshold-img-lines/threshold-img-lines.component';
import { PasswordPolicyErrorsComponent } from './components/password-policy-errors/password-policy-errors.component';


@NgModule({
    declarations: [
        ModalInfoComponent,
        NotificationComponent,
        ThresholdImgLinesComponent,
        PasswordPolicyErrorsComponent
    ],
    exports: [
        ModalInfoComponent,
        ThresholdImgLinesComponent,
        PasswordPolicyErrorsComponent
    ],
    imports: [
        CommonModule,
        MatDialogModule,
        MatButtonModule
    ]
})
export class SharedModule { }
