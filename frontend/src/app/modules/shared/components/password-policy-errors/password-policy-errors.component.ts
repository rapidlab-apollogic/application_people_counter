import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-password-policy-errors',
    templateUrl: './password-policy-errors.component.html',
    styleUrls: ['./password-policy-errors.component.scss']
})
export class PasswordPolicyErrorsComponent {

    @Input() set password(val: string) {
        this.validatePassword(val);
    }
    @Input() touched = false;
    passwordValidation: any;

    validatePassword(val: string) {
        const password = val;
        const errors: {[key: string]: any} = {}

        if (password?.length < 8) {
            errors['length'] = true;
        }

        if (password?.search(/\d/) < 0) {
            errors['digit'] = true;
        }

        if (password?.search(/[a-z]/) < 0) {
            errors['lowercase'] = true;
        }

        if (password?.search(/[A-Z]/) < 0) {
            errors['uppercase'] = true;
        }

        if (password?.search(/.*[!@#$%^&*()=+_-]/g) < 0) {
            errors['special'] = true;
        }

        if (Object.keys(errors).length) {
            this.passwordValidation = errors;
        } else {
            this.passwordValidation = null;
        }
    }

}
