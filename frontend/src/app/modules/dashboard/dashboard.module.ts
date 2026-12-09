import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard.component';
import { TopBarComponent } from './partials/top-bar/top-bar.component';
import { LiveViewComponent } from './live-view/live-view.component';
import { SettingsComponent } from './settings/settings.component';
import { RouterModule } from '@angular/router';
import { CounterBoxComponent } from './partials/counter-box/counter-box.component';
import { SettingsNavBoxComponent } from './settings/settings-nav-box/settings-nav-box.component';
import { PagesComponent } from './settings/pages/pages.component';
import { LimitsComponent } from './settings/pages/limits/limits.component';
import { SoftwareComponent } from './settings/pages/software/software.component';
import { DeviceComponent } from './settings/pages/device/device.component';
import { PasswordComponent } from './settings/pages/password/password.component';
import { GoBackComponent } from './partials/go-back/go-back.component';
import { AuthModule } from '../auth/auth.module';
import { SharedModule } from '../shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SectionIpComponent } from './partials/section-ip/section-ip.component';
import { SectionPeopleCountingComponent } from './partials/section-people-counting/section-people-counting.component';
import { SectionTemperatureMeasurementComponent }
    from './partials/section-temperature-measurement/section-temperature-measurement.component';
import { SectionAdvancedComponent } from './partials/section-advanced/section-advanced.component';
import { ArchiveComponent } from './live-view/archive/archive.component';
import { SectionSummaryComponent } from './partials/section-summary/section-summary.component';
import { SectionCamComponent } from './partials/section-cam/section-cam.component';
import { SectionDeviceNameComponent } from './partials/section-device-name/section-device-name.component';
import { SectionResetComponent } from './partials/section-reset/section-reset.component';
import { MaintenanceComponent } from './settings/pages/maintenance/maintenance.component';

@NgModule({
    declarations: [
        DashboardComponent,
        TopBarComponent,
        LiveViewComponent,
        SettingsComponent,
        CounterBoxComponent,
        SettingsNavBoxComponent,
        PagesComponent,
        LimitsComponent,
        SoftwareComponent,
        DeviceComponent,
        PasswordComponent,
        GoBackComponent,
        SectionIpComponent,
        SectionPeopleCountingComponent,
        SectionAdvancedComponent,
        ArchiveComponent,
        SectionSummaryComponent,
        SectionCamComponent,
        SectionDeviceNameComponent,
        SectionResetComponent,
        MaintenanceComponent
    ],
    imports: [
        CommonModule,
        RouterModule,
        AuthModule,
        SharedModule,
        ReactiveFormsModule,
        FormsModule
    ]
})
export class DashboardModule {
}
