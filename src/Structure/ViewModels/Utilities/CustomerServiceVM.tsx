import { InterActive } from "../../../MyLib/Structure/Utilities/ViewModelStructure";
import { CustomerServiceClient } from "../../Api/Clients/CustomerServiceClient";
import { customerService } from "../../Models/customerService";

export class CustomerServiceVM extends InterActive{
    
    
    private _data : customerService = {whatsapp:'' , mobile:''};
    public get data() : customerService {
        return this._data;
    }
    public set data(v : customerService) {
        this._data = v;
        this.update()
    }
    
    constructor(){
        super()
        this.get()
    }

    public get(){
        this.loading(async()=>{
            let response = await new CustomerServiceClient().find('1')
            if(response){
                this._data = response
            }
            this.update()
        })
    }
    
    
}