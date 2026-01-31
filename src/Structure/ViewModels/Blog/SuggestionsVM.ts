import { HttpStatusCode } from "axios";
import { ArticalCard } from "../../Types/Models";
import { InterActive } from "../../../MyLib/Structure/Utilities/ViewModelStructure";
import { Artical } from "../../Models/Articale";
import { ArticaleClient } from "../../Api/Clients/ArticaleClient";

export class SuggestionsVM extends InterActive{
    private list : Artical[] =[]

    public get List():Artical[] { return this.list }

    private set List(value:Artical[]){ this.list = value ; this.update() }

    public load(id:string){
        this.loading(
            async ()=>{
                if(id.length>0){
                    try{
                        const response = await new ArticaleClient().getCollection()  
                        if(response)
                        {
                            if(response.length > 0){
                                this.List = response
                                this.Messege =''
                            }else{
                                this.Messege = 'لا توجد اسئلة ...'
                            }
                        }else {
                            this.Messege = 'خطأ غير معروف ... برجاء مراجعة الاتصال بالانترنت و اعادة المحاولة 1'
                        }
                    }catch{
                        this.Messege = 'خطأ غير معروف ... برجاء مراجعة الاتصال بالانترنت و اعادة المحاولة 2'
                    }
                }else this.Messege = 'خطأ غير معروف ... برجاء مراجعة الاتصال بالانترنت و اعادة المحاولة 3'
            }
        )
    }
}