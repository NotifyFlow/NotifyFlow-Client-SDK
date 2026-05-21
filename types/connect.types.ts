export interface NotificationPayload
{
    deliveryId:string;
    notificationId:string;
    notificationType:string;
    title:string;
    body:string;
    createdAt:Date;
}