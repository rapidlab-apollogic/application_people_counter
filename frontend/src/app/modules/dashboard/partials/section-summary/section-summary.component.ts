import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { RestSummaryData } from '../../../../interfaces/rest-summary-data';
import { SocketService } from '../../../../services/socket.service';
import { SocketIoEvents } from '../../../shared/enums/socket-io-events';

@Component({
    selector: 'app-section-summary',
    templateUrl: './section-summary.component.html',
    styleUrls: ['./section-summary.component.scss']
})
export class SectionSummaryComponent implements OnInit, OnDestroy {

    @Input() limit: number | null | undefined;
    summaryData: RestSummaryData = {};
    subscription = new Subscription();

    constructor(private socketService: SocketService) {
    }

    ngOnInit(): void {
        this.fetchLastStreamMsg();
        this.subscribeToSocketSummary();
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }

    fetchLastStreamMsg() {
        this.summaryData = this.socketService.getLastMessage(SocketIoEvents.SUMMARY) || {
            entered: 1000,
            left: 50,
            inside: 950,
            notification_counter: true,
            notification_fever: true
        }
    }

    subscribeToSocketSummary() {
        this.subscription.add(
            this.socketService.summaryStream$.subscribe((msg: RestSummaryData) => {
                this.summaryData = msg;
            })
        );
    }

}
