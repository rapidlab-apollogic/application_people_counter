import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { passwordConfirmValidator } from '../../../validators/password-confirm';
import { passwordValidator } from '../../../validators/password';
import { UserService } from '../../../services/user.service';
import { RestCredentials } from '../../../interfaces/rest-credentials';
import { Subscription } from 'rxjs';

@Component({
    selector: 'app-set-new-password',
    templateUrl: './set-new-password.component.html',
    styleUrls: ['./set-new-password.component.scss']
})
export class SetNewPasswordComponent implements OnInit, OnDestroy {

    loginForm: FormGroup | undefined;
    processing = false;
    subscription = new Subscription();

    constructor(private fb: FormBuilder,
                private userService: UserService) {
    }

    ngOnInit(): void {
        this.initForm();
        this.subscribeToLoginAction();
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }

    get password(): FormControl {
        return this.loginForm?.get('password') as FormControl;
    }

    get confirmPassword(): FormControl {
        return this.loginForm?.get('confirmPassword') as FormControl;
    }

    initForm() {
        this.loginForm = this.fb.group({
            password: ['', {validators: passwordValidator()}],
            confirmPassword: ['', {validators: passwordConfirmValidator('')}]
        });
        this.subscribeToFormChanges();
    }

    subscribeToFormChanges() {
        this.password.valueChanges.subscribe(newPassword => {
            this.confirmPassword.clearValidators();
            this.confirmPassword.setValidators(passwordConfirmValidator(newPassword));
            this.confirmPassword.updateValueAndValidity();
        });
    }

    subscribeToLoginAction() {
        this.subscription.add(
            this.userService.userLoginLogout$.subscribe({
                next: () => {
                    this.processing = false;
                }
            })
        );
    }

    submit() {
        this.loginForm?.markAllAsTouched();
        if (this.loginForm?.valid) {
            this.processing = true;
            const credentials: RestCredentials = {
                password: this.password.value,
                confirmPassword: this.confirmPassword.value,
            }
            this.userService.loginUser(credentials, true);
        }
    }

}
