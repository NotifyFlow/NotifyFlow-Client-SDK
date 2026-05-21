import { Socket } from "socket.io-client"
import { SOCKET_EVENTS } from "../events/socket.events.js"


export async function sendACK(socket:Socket,deliveryId:string)
{
    socket.emit(SOCKET_EVENTS.ACKNOWLEDGEMENT_RECEIVED,{
        deliveryId:deliveryId
    });
}