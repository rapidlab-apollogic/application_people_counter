import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class DialogService {
    private _showInfoDialog = false;

    get showInfoDialog() {
        return this._showInfoDialog;
    }

    closeModal(e: any) {
        e.preventDefault();
        e.stopPropagation();
        this._showInfoDialog = false;
    }

    showModal(e: any) {
        e.preventDefault();
        e.stopPropagation();
        this._showInfoDialog = true;
    }
}
