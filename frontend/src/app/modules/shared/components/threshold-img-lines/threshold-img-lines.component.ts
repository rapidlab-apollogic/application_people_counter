import { AfterViewInit, Component, ElementRef, Input, OnChanges, Renderer2, ViewChild } from '@angular/core';

@Component({
    selector: 'app-threshold-img-lines',
    templateUrl: './threshold-img-lines.component.html',
    styleUrls: ['./threshold-img-lines.component.scss']
})
export class ThresholdImgLinesComponent implements OnChanges, AfterViewInit {

    private _image = '';
    @ViewChild('first') firstLineEl: ElementRef | undefined;
    @ViewChild('second') secondLineEl: ElementRef | undefined;
    @Input() set image(val: string) {
        this._image = `data:image/png;base64,${val}`;
    }
    @Input() isOneLineSelected = true;
    @Input() linePosition = 100;
    firstLinePosition: number | undefined;
    secondLinePosition: number | undefined;

    get image() {
        return this._image;
    }

    constructor(private renderer: Renderer2
    ) {
    }

    ngOnChanges() {
        this.setLinePositions();
        this.refreshLines();
    }

    ngAfterViewInit() {
        this.setLinePositions();
        this.refreshLines();
    }

    private refreshLines() {
        if (!this.firstLineEl || !this.secondLineEl) {
            return;
        }
        this.renderer.setStyle(
            this.firstLineEl?.nativeElement,
            'bottom',
            this.firstLinePosition + '%'
        );
        if (!this.isOneLineSelected) {
            this.renderer.setStyle(
                this.secondLineEl?.nativeElement,
                'bottom',
                this.secondLinePosition + '%'
            );
        }
    }

    private setLinePositions() {
        if (this.linePosition === undefined ||
            this.linePosition === null ||
            this.linePosition > 100 ||
            this.linePosition < 0) {
            this.linePosition = 100;
        }
        if (this.isOneLineSelected) {
            this.firstLinePosition = this.linePosition;
            return;
        }
        // 55 - 100
        if (this.linePosition >= 55) {
            this.firstLinePosition = this.linePosition;
            this.secondLinePosition = 100 - this.linePosition;
            return;
        }
        // 45 - 54
        if (this.linePosition < 55 && this.linePosition >= 45) {
            this.firstLinePosition = 55;
            this.secondLinePosition = 45;
            return;
        }
        // 0 - 44
        if (this.linePosition < 45) {
            this.firstLinePosition = this.linePosition;
            this.secondLinePosition = 100 - this.linePosition;
            return;
        }
    }
}
