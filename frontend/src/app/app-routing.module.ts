import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { FirstTimeLoginGuard } from './guards/first-time-login.guard';
import { AuthGuard } from './guards/auth.guard';
import { LoginComponent } from './modules/auth/login/login.component';
import { DashboardComponent } from './modules/dashboard/dashboard.component';
import { LiveViewComponent } from './modules/dashboard/live-view/live-view.component';
import { SettingsComponent } from './modules/dashboard/settings/settings.component';
import { PagesComponent } from './modules/dashboard/settings/pages/pages.component';
import { PasswordComponent } from './modules/dashboard/settings/pages/password/password.component';
import { LimitsComponent } from './modules/dashboard/settings/pages/limits/limits.component';
import { SoftwareComponent } from './modules/dashboard/settings/pages/software/software.component';
import { DeviceComponent } from './modules/dashboard/settings/pages/device/device.component';
import { SetNewPasswordComponent } from './modules/auth/set-new-password/set-new-password.component';
import { ArchiveComponent } from './modules/dashboard/live-view/archive/archive.component';
import { MaintenanceComponent } from './modules/dashboard/settings/pages/maintenance/maintenance.component';

const routes: Routes = [
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: LoginComponent,
        canActivate: [FirstTimeLoginGuard]
    },
    {
        path: 'update-password',
        component: SetNewPasswordComponent,
    },
    {
        path: 'dashboard',
        component: DashboardComponent,
        canActivate: [AuthGuard],
        children: [
            {
                path: 'live-view', // child route path
                component: LiveViewComponent, // child route component that the router renders
            },
            {
                path: 'settings',
                component: SettingsComponent, // another child route component that the router renders
            },
        ]
    },
    {
        path: 'setting',
        component: PagesComponent,
        canActivate: [AuthGuard],
        children: [
            {
                path: 'change-password',
                component: PasswordComponent
            },
            {
                path: 'limit',
                component: LimitsComponent
            },
            {
                path: 'update-software',
                component: SoftwareComponent
            },
            {
                path: 'device-settings',
                component: DeviceComponent
            },
            {
                path: 'under-maintenance',
                component: MaintenanceComponent,
            },
        ]
    },
    {
        path: 'archive',
        component: ArchiveComponent,
        canActivate: [AuthGuard],
    },
    { path: '**', redirectTo: '/login', pathMatch: 'prefix' }
];

@NgModule({
    imports: [RouterModule.forRoot(routes, { useHash: true })],
    exports: [RouterModule]
})
export class AppRoutingModule {
}
