import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DialogService } from '../../../../../services/dialog.service';
import { Router } from '@angular/router';
import { passwordValidator } from '../../../../../validators/password';
import { passwordConfirmValidator } from '../../../../../validators/password-confirm';
import { ApiService } from '../../../../../services/api.service';
import { Subscription, take } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../../../../../services/user.service';

@Component({
    selector: 'app-password',
    templateUrl: './password.component.html',
    styleUrls: ['./password.component.scss']
})
export class PasswordComponent implements OnInit, OnDestroy {

    form: FormGroup | undefined;
    processing = false;
    subscription = new Subscription();

    get currentPassword(): FormControl {
        return this.form?.get('currentPassword') as FormControl;
    }

    get newPassword(): FormControl {
        return this.form?.get('newPassword') as FormControl;
    }

    get confirmPassword(): FormControl {
        return this.form?.get('confirmPassword') as FormControl;
    }

    get showCurrentPasswordValidationError(): boolean {
        return this.currentPassword.errors && this.currentPassword.errors['required'] &&
            (this.currentPassword.touched || this.currentPassword.dirty);
    }

    get showNewPasswordValidationError(): boolean {
        return this.newPassword?.errors &&
            (this.newPassword.touched || this.newPassword.dirty) &&
            (this.newPassword.errors['length'] ||
            this.newPassword.errors['digit'] ||
            this.newPassword.errors['lowercase'] ||
            this.newPassword.errors['uppercase'] ||
            this.newPassword.errors['special']);
    }

    get showConfirmPasswordValidationError(): boolean {
        return this.confirmPassword?.errors &&
            (this.confirmPassword.touched || this.confirmPassword.dirty) && this.confirmPassword.errors['notSame'];
    }

    constructor(public dialogService: DialogService,
                private router: Router,
                private fb: FormBuilder,
                private apiService: ApiService,
                private toastrService: ToastrService,
                private userService: UserService) {
    }

    ngOnInit() {
        this.initForm();
        this.subscribeForm();
        this.subscribeToLoginAction();
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }

    initForm() {
        this.form = this.fb.group({
            currentPassword: ['', Validators.required],
            newPassword: ['', [Validators.required, passwordValidator()]],
            confirmPassword: ['', [passwordConfirmValidator('')]]
        });
    }

    subscribeForm() {
        this.newPassword.valueChanges.subscribe((newPassword) => {
            this.confirmPassword.clearValidators();
            this.confirmPassword.setValidators(passwordConfirmValidator(newPassword));
            this.confirmPassword.updateValueAndValidity();
        })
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

    submit(e: any) {
        e.preventDefault();

        this.form?.markAllAsTouched();
        if (this.form?.invalid) {
            return;
        }
        this.processing = true;
        this.apiService.changeUserPassword(this.form!.value).pipe(take(1)).subscribe({
            next: () => {
                this.toastrService.success('Password has been updated!');
                this.processing = false;
            },
            error: () => {
                this.toastrService.info('Something went wrong. Check your data or try again later.');
                this.processing = false;
            }
        });
    }

    cancel() {
        this.router.navigate(['dashboard', 'settings']).then();
    }

}
