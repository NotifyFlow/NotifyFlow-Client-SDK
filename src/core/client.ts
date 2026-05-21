import { Socket } from "socket.io-client";
import type { NotifyFlowClientConfig } from "../../types/client.types.js";
import { createSocket } from "../core/socket.js";
import type { NotificationPayload } from "../../types/connect.types.js";
import { SOCKET_EVENTS } from "../events/socket.events.js";
import { sendACK } from "../realtime/acknowledgement.js";
import { getOrCreateDeviceId } from "../device/device.manager.js";
import { refreshPushToken } from "../push/refresh.js";
import { unregisterDevice } from "../push/unregister.js";

export class NotifyFlowClient {
    private socket:Socket;

    constructor(private config:NotifyFlowClientConfig)
    {
        this.socket = createSocket(this.config);
    }

    isConnected()
    {
        return this.socket.connected;
    }

    connect(callback:()=>void)
    {
        this.socket.on(SOCKET_EVENTS.CONNECT,callback)
    }

    disconnect(callback:(reason:string)=>void)
    {
        this.socket.on(SOCKET_EVENTS.DISCONNECT,callback);
    }
    
    onError(callback:(error:Error)=>void)
    {
        this.socket.on(SOCKET_EVENTS.CONNECT_ERROR,callback);
    }

    getDevice()
    {
        return getOrCreateDeviceId();
    }    

    unregisterDevice()
    {
        return unregisterDevice(this.socket);
    }

    async refreshPushToken()
    {
        return await refreshPushToken(this.config.firebaseConfig!,this.config.vapidKey!);
    }

    onNotification(callback:(notification:NotificationPayload)=>void)
    {
        this.socket.on(SOCKET_EVENTS.NEW_NOTIFICATION,async(data:NotificationPayload)=>{
            try{
                sendACK(this.socket,data.deliveryId);
                callback(data);
            }
            catch(e)
            {
                console.error(e);
            }
        })
    }

    onDestroy()
    {
        this.socket.removeAllListeners();
        this.socket.disconnect();
    }
    
}