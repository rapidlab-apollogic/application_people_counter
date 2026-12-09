import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function passwordConfirmValidator(passwordValue: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
        const confirmPassword = control.value;
        if (passwordValue !== confirmPassword) {
            return { notSame: true };
        }
        return null;
    }
}
