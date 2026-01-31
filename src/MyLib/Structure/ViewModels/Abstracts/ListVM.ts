import { AxiosClientRepository } from "../../Handlers/AxiosClient";
import { IPaginatedResponse } from "../../Interfaces/ResponsesData";
import { InterActive } from "../../Utilities/ViewModelStructure";

export abstract class PaginatedListVM<T extends {id?:string}>  extends InterActive{
    private initialData:IPaginatedResponse<T> = { data:[] , pagination:{total:0 , per_page:10 , count : 0 , total_pages:0 , current_page:1 }}
    protected reverse:boolean
    protected clientType:{new():AxiosClientRepository<T>}
    protected data:(IPaginatedResponse<T>) = this.initialData
    public get Data():(IPaginatedResponse<T>) { return this.data }
    public set Data(v:(IPaginatedResponse<T>)){ this.data = v; this.update() }

    private newItem:T|undefined;
    public get NewItem():T|undefined{ return this.newItem  }
    public set NewItem(value:T|undefined){ this.newItem = value ; this.update()  }

    constructor(clientType:{new():AxiosClientRepository<T>}, reverse:boolean, data?:IPaginatedResponse<T>){
        super()
        this.clientType = clientType
        if(data){
            this.initialData = data
            this.data = data
        }
        this.reverse = reverse
        this.messege = 'لا توجد بيانات'
    }

    public initiate(): void {
        this.getPage()
    }

    public getPage(page?:number,reverse?:boolean){
        if(reverse === undefined) reverse = this.reverse
        this.loading(async()=>{
            this.error = true
            const response = await new this.clientType().getPage(page??1)
            if(response){
                this.data = response
                this.error = false
            }
            this.update()
        })
    }

    public async edit(item:T , onSuccess?:()=>void , onFail?:()=>void){
        this.error = true
        const success = ()=>{
            this.data.data = [...this.data.data.map(a=>a?.id==item?.id?(item as T):a as T)]
            if(onSuccess)onSuccess()
            this.error = false
        }
        const response = await new this.clientType().insert(item ,{onSuccess:success , onfail:onFail , onDrop:onFail})
        
        this.update()
    }

    public async delete(id:string , onSuccess?:()=>void , onFail?:()=>void){
        this.error = true
        const success = ()=>{
            this.data.data = [...this.data.data.filter(a=>a?.id!=id)]
            if(onSuccess)onSuccess()
            this.error = false
        }
        const response = await new this.clientType().delete(id,{onSuccess:success , onfail:onFail , onDrop:onFail})
        this.update()
    }

    public async add(){
        this.error = true
        const success = ()=>{
            this.error = false
            this.newItem = undefined
            this.getPage()
        }
        if(this.newItem)
        {
            await new this.clientType().insert(this.newItem,{onSuccess:success})
            this.update()
        } 
    }
}

export class ListVM<T extends {id?:string}>  extends InterActive{
    private initialData:T[] = []
    protected reverse:boolean
    private count:string ='10'
    protected clientType:{new():AxiosClientRepository<T>}
    protected data:(T)[] = this.initialData
    public get Data():(T)[] { return this.data }
    public set Data(v:(T)[]){ this.data = v; this.update() }

    private newItem:T|undefined;
    public get NewItem():T|undefined{ return this.newItem  }
    public set NewItem(value:T|undefined){ this.newItem = value ; this.update()  }

    public initiate(reverse?:boolean): void {
        if(reverse === undefined) reverse = this.reverse
        this.loading(async()=>{
            this.error = true
            await this.preInitiate()
            const response = await new this.clientType().getAll(reverse)
            if(response){
                this.data = response
                this.error = false
            }
            await this.afterInitiate()
            this.update()
        })
    }

    public async preInitiate():Promise<void>{}
    public async afterInitiate():Promise<void>{}

    constructor(clientType:{new():AxiosClientRepository<T>}, reverse:boolean, data?:T[]){
        super()
        this.clientType = clientType
        if(data){
            this.initialData = data
            this.data = data
        }
        this.reverse = reverse
        this.messege = 'لا توجد بيانات'
       // this.initiate()
    }

    public getAll(reverse?:boolean){
        if(reverse === undefined) reverse = this.reverse
        this.loading(async()=>{
            this.error = true
            const response = await new this.clientType().getAll(reverse)
            if(response){
                this.data = response
                this.error = false
            }
            this.update()
        })
    }
    public get(reverse?:boolean){
        if(reverse === undefined) reverse = this.reverse
        this.loading(async()=>{
            this.error = true
            let first = this.data.length>0?this.data[this.data.length-1]?.id:''
            const response = await new this.clientType().getCollection(first,this.count,reverse)
            if(response){
                this.data = [...this.data,...response]
                this.error = false
            }
            this.update()
        })
    }
    public refresh(reverse?:boolean){
        if(reverse === undefined) reverse = this.reverse
        this.loading(async()=>{
            this.error = true
            const response = await new this.clientType().getCollection('',this.count,reverse)
            if(response){
                this.data = [...response]
                this.error = false
            }
            this.update()
        })
    }

    public async edit(item:T , onSuccess?:()=>void , onFail?:()=>void){
        this.error = true
        const success = ()=>{
            this.data = [...(this.data).map(a=>a?.id==item?.id?(item as T):a as T)]
            if(onSuccess)onSuccess()
            this.error = false
        }
        const response = await new this.clientType().insert(item ,{onSuccess:success , onfail:onFail , onDrop:onFail})
        
        this.update()
    }

    public async delete(id:string , onSuccess?:()=>void , onFail?:()=>void){
        this.error = true
        const success = ()=>{
            this.data = [...this.data.filter(a=>a?.id!=id)]
            if(onSuccess)onSuccess()
            this.error = false
        }
        const response = await new this.clientType().delete(id,{onSuccess:success , onfail:onFail , onDrop:onFail})
        this.update()
    }

    public async add(){
        this.error = true
        const success = ()=>{
            this.error = false
            this.newItem = undefined
            this.refresh()
        }
        if(this.newItem)
        {
            await new this.clientType().insert(this.newItem,{onSuccess:success})
            this.update()
        } 
    }
}