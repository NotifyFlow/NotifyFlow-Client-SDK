export class PushInitializationError extends Error
{
    constructor(message:string)
    {
        super(message);
        this.name ="PushInitializationError";
    }
} 


