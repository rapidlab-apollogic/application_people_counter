import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-counter-box',
    templateUrl: './counter-box.component.html',
    styleUrls: ['./counter-box.component.scss']
})
export class CounterBoxComponent {
    private _counter: string = '';
    @Input() label = '';
    @Input()
    set counter(val: any) {
        this._counter = Number.isInteger(val) ? val + '' : 'N/A';
    }
    get counter(): string {
        return this._counter;
    }
    @Input() notificationCounter = 0;
}
