import { Component, Input, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Subscription } from 'rxjs';
import { SocketService } from '../../../../services/socket.service';
import { SocketIoEvents } from '../../../shared/enums/socket-io-events';

@Component({
    selector: 'app-section-cam',
    templateUrl: './section-cam.component.html',
    styleUrls: ['./section-cam.component.scss']
})
export class SectionCamComponent implements OnInit {

    private _showFeverCam: boolean = false;
    private _showCounterCam: boolean = false;
    @Input() set showFeverCam(val: boolean | undefined) {
        this._showFeverCam = !!val;
        const feverData = this.socketService.getLastMessage(SocketIoEvents.STREAM_FEVER);
        this.feverPath = feverData ? this.imgPrefixBase64 + feverData : '';
    }
    @Input() set showCounterCam(val: boolean | undefined) {
        this._showCounterCam = !!val;
        const counterData = this.socketService.getLastMessage(SocketIoEvents.STREAM_COUNTER);
        this.counterPath = counterData ? this.imgPrefixBase64 + counterData : '';
    }
    feverPath: string | SafeResourceUrl = '';
    counterPath: string | SafeResourceUrl = '';
    imgPrefixBase64 = 'data:image/jpg;base64,';
    subscription = new Subscription();

    get showFeverCam(): boolean {
        return this._showFeverCam;
    }

    get showCounterCam(): boolean {
        return this._showCounterCam;
    }

    constructor(private sanitizer: DomSanitizer,
                private socketService: SocketService) {
    }

    ngOnInit() {
        this.subscribeToStreams();
    }

    subscribeToStreams() {
        this.subscription.add(
            this.socketService.feverStream$.subscribe((data: any) => {
                this.feverPath = this.sanitizer.bypassSecurityTrustResourceUrl(`${this.imgPrefixBase64}${data}`);
            })
        );
        this.subscription.add(
            this.socketService.counterStream$.subscribe((data: any) => {
                this.counterPath = this.sanitizer.bypassSecurityTrustResourceUrl(`${this.imgPrefixBase64}${data}`);
            })
        );
    }
}

