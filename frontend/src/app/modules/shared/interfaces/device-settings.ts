export interface DeviceSettings {
    image: string;
    oneLine: boolean;
    linePosition: number;
    refresh: number;
    keepArchiveTime: number;
    showLastImagesNumber: number;
    scheduler: number;
    autoReset: boolean;
    resetTime: string;
}

export interface DeviceSettingsRest {
    oneLine?: boolean;
    linePosition?: number;
    refresh?: number;
    keepArchiveTime?: number;
    showLastImagesNumber?: number;
    scheduler?: number;
    autoReset?: boolean;
    resetTime?: string;
}
