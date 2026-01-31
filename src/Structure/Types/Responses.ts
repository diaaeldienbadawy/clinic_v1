import { Token } from "../Models/Token"
import { User } from "../Models/User"

export interface StatusResponse{
    success:boolean , messege:string
}
export interface DataResponse<T> extends StatusResponse{
    data:T
}
export type Response<T> = StatusResponse | DataResponse<T>

export interface IResponse<T>{
    status:boolean,
    error_code:string,
    messege:string,
    data:T
}

export interface ILoginResponseData{
    user:User,
    role:string, 
    permissions:string[],
    accessToken:Token,
    refreshToken:Token,
    remmberToken:Token
}

export interface IPaginatedResponse<T>{
    current_page:number,
    last_page:number,
    data:T[]
}

