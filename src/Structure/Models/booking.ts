import { branch } from "./branch"
import { period } from "./period"
import { UserProfile } from "./User"

export interface booking{
    id?:string
    name: string  
    period_id:string
    period?:period
    date:string
    mobile:string
    whatsapp:string
    type:'normal'|'urgent'|'follow up'
    status?:'pending'|'paid'|'canceled'
    booking_number?:number
    price?:number
}