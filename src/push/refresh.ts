import firebase from "firebase/compat/app";
import { getStoredPushToken, storePushToken } from "../storage/push.storage.js";
import { initializePush } from "./initialize.js";
import { getFCMToken } from "./token.js";
import { initializeFirebase } from "./firebase.js";
import { getOrCreateDeviceId } from "../device/device.manager.js";

export async function refreshPushToken(firebaseConfig:object,vapidKey:string)
{
    const firebaseApp = initializeFirebase(firebaseConfig);
    const fcmToken = await getFCMToken(firebaseApp,vapidKey);

    const storedFcm = getStoredPushToken();
    if(storedFcm ===  fcmToken)
        return null;
    storePushToken(fcmToken);
    
    return {deviceId: getOrCreateDeviceId() , fcmToken:fcmToken};
}