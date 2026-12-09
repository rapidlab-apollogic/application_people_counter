import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function passwordValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
        const password = control.value;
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
            return errors;
        }
        return null;
    }
}
