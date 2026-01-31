import { HttpStatusCode } from "axios";
import { QueryPrams } from "../../../Components/Layout/Facilities";
import { InterActive } from "../../../MyLib/Structure/Utilities/ViewModelStructure";
import { FQAClient } from "../../Api/Clients/FQAClient";
import { fqa } from "../../Models/fqa";


export class FQAVM extends InterActive{
    private pagesCount:number = 1
    private list : fqa[] =[]

    public get PagesCount():number { return this.pagesCount }
    public get List():fqa[] { return this.list }

    private set PagesCount(value:number){ this.pagesCount = value ; this.update() }
    private set List(value:fqa[]){ this.list = value ; this.update() }

    public load(page:string){
        this.loading(
            async ()=>{
                if(page.length>0){
                    try{
                        const response = await new FQAClient().getPage(Number(page))
                        if(response){
                            if(response.data.length > 0){
                                this.PagesCount = response.pagination.count
                                this.List = response.data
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