import { initializeApp } from "firebase/app";

export function initializeFirebase(firebaseConfigObj:object)
{
    return initializeApp(firebaseConfigObj); //client provides Firebase config.
}