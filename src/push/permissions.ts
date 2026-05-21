// This module Requests Permimssion to give Push Notifications

export async function requestPushPermission()
{
    const permission = await Notification.requestPermission();

    if(permission === "denied")
        throw new Error("Push Notifications permission denied");


}