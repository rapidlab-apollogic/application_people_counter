import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login/login.component';
import { PasswordFieldComponent } from './partials/password-field/password-field.component';
import { SetNewPasswordComponent } from './set-new-password/set-new-password.component';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';

@NgModule({
    declarations: [
        LoginComponent,
        PasswordFieldComponent,
        SetNewPasswordComponent
    ],
    exports: [
        PasswordFieldComponent
    ],
    imports: [
        CommonModule,
        ReactiveFormsModule,
        SharedModule,
    ]
})
export class AuthModule {
}
