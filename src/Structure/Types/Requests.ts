

export interface ILoginData{
    employee_key:string,
    password:string,
    remember:boolean
}
export interface SearchData{
    search?:string ,
    filter?:string, 
    max?:string , 
    min?:string , 
    page_count?:number ,
    page?:number
}