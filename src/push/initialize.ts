import type { DeviceRegistrationPayload } from "../../types/push.types.js";
import { getOrCreateDeviceId } from "../device/device.manager.js";
import { PushInitializationError } from "../errors/push.errors.js";
import { initializeFirebase } from "./firebase.js";
import { requestPushPermission } from "./permissions.js";
import { getFCMToken } from "./token.js";

export async function initializePush(firebaseConfig:object,vapidKey:string):Promise<DeviceRegistrationPayload>
{
    try{
        await requestPushPermission();

        const firebaseApp = initializeFirebase(firebaseConfig);

        const fcmToken = await getFCMToken(firebaseApp,vapidKey)

        const deviceId = getOrCreateDeviceId();

        return {deviceId,fcmToken};
    }
    catch(e)
    {
        if(e instanceof Error)
            throw new PushInitializationError(`Push initialization failed: ${e.message}`);
        throw new PushInitializationError("Push initialization failed");
    }
}