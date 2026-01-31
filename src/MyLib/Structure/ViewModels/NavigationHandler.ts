import { Location, NavigateFunction } from "react-router-dom";
import { ViewModel } from "../Utilities/ViewModelStructure";
import { mainPath } from "../Constants/MainPath";



export class NavigationHandler extends ViewModel{
    protected navigator:NavigateFunction = (a)=>{}
    protected locator:()=>string =()=>''
    public location :Location<any>|null=null

    public setNavigator(value:NavigateFunction){
        this.navigator = value;
    }

    public setLocator(value:()=>string ){
        this.locator = value;
    }
    public setLocation(value:Location<any>){
        this.location = value
    }

    public removeQueryParameter (key:string){
        const searchParams = new URLSearchParams(this.location?.search);
        searchParams.delete(key)
        this.navigator({
            pathname: this.location?.pathname,
            search: searchParams.toString()
          }, { replace: true });
    }

    public updateQueryParam (key:string , value:string) {
        const searchParams = new URLSearchParams(this.location?.search);
        searchParams.set(key, value);
        this.navigator({
          pathname: this.location?.pathname,
          search: searchParams.toString()
        }, { replace: true });
    }

    protected navigateTo (path:string){
        if(this.navigator)this.navigator(mainPath+path);
    }


    public getLocation():string{
        return this.locator()
    }
}