import { DEVICE_STORAGE_KEY } from "../constants/constants.js";

export function getOrCreateDeviceId()
{
    let deviceId = localStorage.getItem(DEVICE_STORAGE_KEY);

    if(deviceId)
       return deviceId;
    
    deviceId = crypto.randomUUID();

    localStorage.setItem(DEVICE_STORAGE_KEY,deviceId);
    return deviceId;
}

export function removeDeviceId()
{
    localStorage.removeItem(DEVICE_STORAGE_KEY);
}