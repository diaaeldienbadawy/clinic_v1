import { HttpStatusCode } from "axios";
import { InterActive } from "../../../MyLib/Structure/Utilities/ViewModelStructure";
import { ArticaleClient } from "../../Api/Clients/ArticaleClient";
import { Artical } from "../../Models/Articale";

export class ArticalVM extends InterActive{
    private artical:Artical|null = null

    public get Artical():Artical | null { return this.artical }

    private set Artical(value:Artical | null){ this.artical = value; this.update() }

    public load(id:string){
        this.loading(
            async ()=>{
                if(id.length>0){
                    try{
                        const response = await new ArticaleClient().find(id)
                        if(response)
                        {
                            this.Artical = response
                            this.Messege =''
                        }else{
                            this.Messege = 'لا توجد اسئلة ...'
                        }

                    }catch{
                        this.Messege = 'خطأ غير معروف ... برجاء مراجعة الاتصال بالانترنت و اعادة المحاولة 2'
                    }
                }else this.Messege = 'خطأ غير معروف ... برجاء مراجعة الاتصال بالانترنت و اعادة المحاولة 3'
            }
        )
    }
}