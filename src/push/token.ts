import { getMessaging, getToken }
from "firebase/messaging";

export async function getFCMToken(firebaseApp:any,vapidKey:string)
{
    const messaging = getMessaging(firebaseApp);
    return await getToken(messaging,{vapidKey});
}