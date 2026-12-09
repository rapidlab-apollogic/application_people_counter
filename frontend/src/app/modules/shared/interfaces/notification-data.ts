import { NotificationType } from '../enums/notification-type';

export interface NotificationData {
    type?: NotificationType;
    timestamp?: number;
    message?: string;
    srcPath?: string;
}
