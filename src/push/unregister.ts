import type { Socket } from "socket.io-client";
import { getOrCreateDeviceId, removeDeviceId } from "../device/device.manager.js";
import { clearStoredPushToken, getStoredPushToken } from "../storage/push.storage.js";

export function unregisterDevice(socket:Socket)
{
        const deviceId = getOrCreateDeviceId();
        const fcmToken = getStoredPushToken();
        socket.disconnect();
        removeDeviceId();
        clearStoredPushToken();
        return {deviceId,fcmToken,platformType:"WEB"};
}