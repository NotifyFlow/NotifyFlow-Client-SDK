import { FCM_TOKEN_STORAGE_KEY } from "../constants/constants.js";

export function getStoredPushToken()
{
    return localStorage.getItem( FCM_TOKEN_STORAGE_KEY);
}

export function storePushToken(token:string)
{
    localStorage.setItem(FCM_TOKEN_STORAGE_KEY,token);
}

export function clearStoredPushToken()
{
    localStorage.removeItem(FCM_TOKEN_STORAGE_KEY);
}