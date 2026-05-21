# NotifyFlow Client SDK

Realtime Notifications, Push Lifecycle Management and Device Infrastructure for NotifyFlow.

The `@notifyflow/client` SDK handles:

* Realtime websocket connectivity
* Presence aware notification delivery
* Automatic delivery acknowledgements
* Device identity management
* Push notification initialization
* FCM token lifecycle management
* Device unregister lifecycle

---

# Installation

```bash
npm install @notifyflow/client
```

---

# Features

* Realtime In-App Notifications
* Automatic Websocket Reconnection
* Automatic Notification ACK Flow
* Persistent Device Identity
* Firebase Push Notification Integration
* FCM Token Refresh Lifecycle
* Device Unregister Lifecycle
* Typed SDK Errors
* Production Grade Device Lifecycle Management

---

# Architecture

NotifyFlow follows a tenant mediated architecture.

The frontend SDK NEVER directly communicates with NotifyFlow backend APIs for device registration.

Instead:

```text
Frontend SDK
↓
Client Backend
↓
NotifyFlow Backend
```

This ensures:

* API keys are never exposed to frontend
* Recipient ownership validation happens on tenant backend
* Device registrations remain secure

---

# Realtime Authentication Flow

```text
Client Backend
↓
Generates temporary realtime token
↓
Frontend receives token
↓
SDK connects through websocket
↓
NotifyFlow validates token
↓
Recipient presence established
```

---

# Device Identity Architecture

The SDK automatically generates and persists a stable `deviceId`.

This deviceId is used for:

* Multi-device tracking
* Presence aware orchestration
* Push notification routing
* Device lifecycle management
* Socket mapping

The SDK stores deviceId locally and reuses it across sessions.

---

# Basic Usage

```ts
import { NotifyFlowClient } from "@notifyflow/client";

const client = new NotifyFlowClient({
    realtimeToken:token,
    websocketUrl:"http://localhost:3000"
});

client.connect();

client.onNotification((notification)=>{

    notificationStore.add({
        id:notification.notificationId,
        title:notification.title,
        body:notification.body,
        createdAt:notification.createdAt
    });

    toast.success(notification.title);

});
```

---

# Client Initialization

```ts
const client = new NotifyFlowClient({
    realtimeToken,
    websocketUrl,
    firebaseConfig,
    vapidKey
});
```

---

# Configuration

| Property       | Required | Description                              |
| -------------- | -------- | ---------------------------------------- |
| realtimeToken  | Yes      | Temporary websocket authentication token |
| websocketUrl   | No       | NotifyFlow websocket endpoint            |
| firebaseConfig | No       | Firebase configuration object            |
| vapidKey       | No       | Firebase public VAPID key                |

---

# Realtime Connection

## Connect

```ts
client.connect();
```

Establishes websocket connection with NotifyFlow realtime infrastructure.

---

## Disconnect

```ts
client.disconnect();
```

Disconnects websocket connection.

---

# Notification Listener

```ts
client.onNotification((notification)=>{

    console.log(notification);

});
```

The SDK automatically:

* Receives realtime notifications
* Sends delivery acknowledgement
* Handles reconnect lifecycle

---

# Notification Payload

```ts
{
    deliveryId:string,
    notificationId:string,
    notificationType:string,
    title:string,
    body:string,
    createdAt:Date
}
```

---

# Automatic ACK Lifecycle

NotifyFlow internally tracks delivery acknowledgement states.

The SDK automatically emits acknowledgement events after successful notification reception.

Delivery lifecycle:

```text
PENDING
↓
PROCESSING
↓
PUBLISHED
↓
SENT
```

`SENT` state occurs only after frontend acknowledgement is received.

---

# Connection Lifecycle Hooks

## onConnect

```ts
client.onConnect(()=>{

    console.log("Connected");

});
```

---

## onDisconnect

```ts
client.onDisconnect((reason)=>{

    console.log(reason);

});
```

---

## onError

```ts
client.onError((error)=>{

    console.log(error);

});
```

---

# Push Notification Initialization

The SDK supports Firebase Cloud Messaging integration.

---

# initializePush

```ts
const payload =
    await client.initializePush();
```

This internally:

* Requests browser notification permission
* Initializes Firebase Messaging
* Generates FCM token
* Creates persistent deviceId
* Stores local push token

---

# initializePush Return Payload

```ts
{
    deviceId:string,
    fcmToken:string,
    platformType:"WEB"
}
```

---

# Device Registration Flow

After obtaining registration payload:

```ts
const payload =
    await client.initializePush();

await fetch("/api/register-device",{
    method:"POST",
    body:JSON.stringify(payload)
});
```

The payload should be sent to YOUR backend.

Your backend then communicates with NotifyFlow backend APIs.

---

# Why Device Registration Goes Through Client Backend

NotifyFlow follows secure tenant mediated infrastructure architecture.

Frontend SDK SHOULD NOT directly register devices with NotifyFlow backend because:

* API keys must remain server side
* Recipient ownership validation belongs to tenant backend
* Device spoofing must be prevented

---

# Push Token Refresh Lifecycle

Firebase tokens may rotate over time.

The SDK provides automatic token synchronization support.

---

# refreshPushToken

```ts
const payload =
    await client.refreshPushToken();
```

---

# Token Refresh Conditions

## Returns Payload

When:

* No previous token exists
* Firebase rotates token
* Token changed

Example:

```ts
{
    deviceId,
    fcmToken,
    platformType:"WEB"
}
```

---

## Returns null

When:

* Existing token is still valid
* No backend update required

---

# Example Usage

```ts
const payload =
    await client.refreshPushToken();

if(payload)
{
    await fetch("/api/register-device",{
        method:"POST",
        body:JSON.stringify(payload)
    });
}
```

---

# Device Unregister Lifecycle

Used during logout flows.

---

# unregisterDevice

```ts
const payload =
    client.unregisterDevice();
```

This internally:

* Disconnects websocket
* Clears local push token
* Clears local device identity

---

# unregisterDevice Return Payload

```ts
{
    deviceId:string,
    fcmToken?:string,
    platformType:"WEB"
}
```

---

# Example Logout Flow

```ts
const payload =
    client.unregisterDevice();

await fetch("/api/unregister-device",{
    method:"POST",
    body:JSON.stringify(payload)
});
```

---

# Error Handling

The SDK exposes typed infrastructure errors.

---

# PushInitializationError

```ts
try{

    await client.initializePush();

}
catch(e)
{
    if(e instanceof PushInitializationError)
    {
        console.log(e.message);
    }
}
```

---

# Platform Support

Current SDK target:

```text
WEB
```

Future SDKs may include:

* React Native
* Android
* iOS

---

# Internal Lifecycle Overview

## Realtime Flow

```text
Temporary Token
↓
Websocket Handshake
↓
Recipient Presence Registration
↓
Realtime Notification Delivery
↓
Automatic ACK
```

---

## Push Flow

```text
Request Permission
↓
Initialize Firebase
↓
Generate FCM Token
↓
Create Device Registration Payload
↓
Send Payload To Client Backend
↓
Client Backend Registers Device
```

---

# SDK Responsibilities

The SDK is responsible for:

* Device identity generation
* Push token lifecycle
* Realtime delivery handling
* ACK lifecycle
* Reconnection handling
* Device cleanup lifecycle

The SDK is NOT responsible for:

* Tenant authentication
* Recipient ownership validation
* Direct backend registration
* Business logic authorization

---

# Production Notes

NotifyFlow Client SDK is designed around production grade notification infrastructure principles:

* Delivery aware acknowledgement semantics
* Tenant mediated security architecture
* Presence aware realtime delivery
* Multi-device lifecycle management
* Typed infrastructure errors
* Push token synchronization lifecycle
* Automatic reconnect handling

---


