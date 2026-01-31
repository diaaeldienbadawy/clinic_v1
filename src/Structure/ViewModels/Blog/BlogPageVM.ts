import { HttpStatusCode } from "axios";
import { ArticalCard } from "../../Types/Models";
import { InterActive } from "../../../MyLib/Structure/Utilities/ViewModelStructure";
import { ArticaleClient } from "../../Api/Clients/ArticaleClient";
import { Artical } from "../../Models/Articale";
import { IPaginatedResponse } from "../../../MyLib/Structure/Interfaces/ResponsesData";

export class BlogPageVM extends InterActive{
    private data?: IPaginatedResponse<Artical>;
    public get Data():IPaginatedResponse<Artical>|undefined{ return this.data  }
    public set Data(value:IPaginatedResponse<Artical>|undefined){ this.data = value ; this.update()  }

    private currentPage:number = 0;
    public get CurrentPage():number{ return this.currentPage  }
    public set CurrentPage(value:number){ this.currentPage = value ; this.update()  }

    public getData(page?:number){
        this.loading(async()=>{
            const response = await new ArticaleClient().getPage(page)
            if(response){
                this.data = response
                this.currentPage = page??1
                this.update()
            }
        })
    }
    public async delete(item:Artical){
        const response = await new ArticaleClient().delete(item.id??'' , {onSuccess:()=>this.getData(this.currentPage)})
    }
}