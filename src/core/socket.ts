// manges:
// socket creation
// auth
// reconnect config

import { io, Socket } from "socket.io-client";
import type { NotifyFlowClientConfig } from "../../types/client.types.js";
import { DEFAULT_WEBSOCKET_URL } from "./config.js";
import { getOrCreateDeviceId } from "../device/device.manager.js";

export function createSocket(config:NotifyFlowClientConfig):Socket
{
    const deviceId = getOrCreateDeviceId();
    return io(config.websocketUrl ?? DEFAULT_WEBSOCKET_URL , {
        auth:{token:config.realtimeToken,deviceId},
        autoConnect:false,
        reconnection:true,
        reconnectionAttempts:5,
        reconnectionDelay:3000
    });
}