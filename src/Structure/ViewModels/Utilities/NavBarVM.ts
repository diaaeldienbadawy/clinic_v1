import { navigator } from "../../../Components/Layout/Facilities";
import { InterActive } from "../../../MyLib/Structure/Utilities/ViewModelStructure";

export class NavBarVM extends InterActive{
    private currentOpenMenuId:string= ''


    public get CurrentOpenMenuId():string { return this.currentOpenMenuId }
    public get normalClass():string { return  'text-color-primary-I '  }
    public get selectedClass():string { return  'text-color-primary-II ' }
    
    public get normalClassSubTab():string { return 'text-color-primary-I ' }
    public get selectedClassSubTab():string { return 'text-color-primary-II ' }


    private pageList:NavBarPageTabModel [] = [
        {key : '/home' , name: 'الرئيسية',onClick:()=>{ navigator.HomePage();  this.pageSelection({page:'/home'}); this.triggerButtonClose() }},
        {key: '/about' , name:'الطبيب' , list:
            [
                { key:'/resume' , name:'السيرة الذاتية' , onClick:()=>{ navigator.ResumePage();this.pageSelection({subPage:'/resume'});this.triggerButtonClose()  } },
                { key:'/certificats' , name:'الشهادات' , onClick:()=>{ navigator.Certificats();this.pageSelection({subPage:'/certificats'});this.triggerButtonClose() } },
                { key:'/team' , name:'الفريق الطبي' , onClick:()=>{ navigator.TeamPage();this.pageSelection({subPage:'/team'});this.triggerButtonClose() } },
            ]},
        {key : '/services', name:'الخدمات' , onClick:()=>{ navigator.Services();  this.pageSelection({page:'/services'});this.triggerButtonClose() } },
        {key : '/blog', name:'مقالات' , onClick:()=>{ navigator.BlogPage();  this.pageSelection({page:'/blog'});this.triggerButtonClose() } },
        {key : '/contact', name:'تواصل معنا' , onClick:()=>{ navigator.ContactPage();  this.pageSelection({page:'/contact'});this.triggerButtonClose() } }
    ]
    private currentPage:NavBarPageTab|undefined= undefined
    private currentSubPage:NavBarPageSubTab|undefined = undefined
    private collapsed:boolean = true
    private tempClass:string= 'bg-white glass-shadow'
    private tempState:boolean = false
    
    public get Pages():NavBarPageTabModel [] { return this.pageList }
    public get CurrentPage():NavBarPageTab|undefined { return this.currentPage }
    public get CurrenSubPage():NavBarPageSubTab|undefined { return this.currentSubPage }
    public get TempClasses():string {return this.tempClass}
    public get Collapsed():boolean {return this.collapsed}
    public get TempState():boolean {return this.tempState}

    public set CurrentPage(value:NavBarPageTab|undefined) { this.currentPage = value; this.update() }
    public set CurrenSubPage(value:NavBarPageSubTab|undefined) { this.currentSubPage = value; this.update() }
    public set CurrentOpenMenuId(value:string) { this.currentOpenMenuId = value; this.update() }
    public set TempClasses(value:string){ this.tempClass=value; this.update()}
    public set Collapsed(value:boolean){ this.collapsed= value;this.triggerTempState(!value); this.update()}
    public set TempState(value:boolean){ this.tempState = value; this.update()}    

    constructor(){
        super()

    }

    //functions 

    public brandClick(){
        navigator.HomePage();  this.pageSelection({page:'/home'}); this.triggerButtonClose()
    }

    public pageSelection(parms:{page?:NavBarPageTab , subPage?:NavBarPageSubTab}){
        if(parms.page){
            this.CurrentPage = parms.page
            this.CurrenSubPage = undefined
        } else if(parms.subPage){
            if(this.isAboutPageChildPath(parms.subPage) ){ this.CurrentPage = '/about' ; this.CurrenSubPage = parms.subPage }
            else { this.CurrentPage = undefined ; this.CurrenSubPage = undefined }
        }else {
            this.CurrentPage = undefined
            this.CurrenSubPage = undefined
        }
    }

    public closeMenu(){
        if(this.CurrentOpenMenuId.length>0){
            const ele = document.getElementById(this.CurrentOpenMenuId);
            if(ele){
                ele.click();
            }
        }
    }


    public triggerButtonClose(buttonId?:string) {
        this.closeMenu()
        const button = document.getElementById('collapse-toggle');
        if (button) {
            if(!button.classList.contains('collapsed')){
                button.click();
            }
        }
    }

    public CheckPath(){
        const location = navigator.getLocation()
        if(location === '/')this.pageSelection({page:'/home'})
        else {
            if(this.isMainPagePath(location))this.pageSelection({page:location as NavBarPageTab})
            else if(this.isAboutPageChildPath(location))this.pageSelection({subPage:location as NavBarPageSubTab})
            else this.pageSelection({})
        }
    }

    public triggerTempState(value:boolean){
        if(value)this.TempState = value;
        else {
            setTimeout(
                ()=>this.TempState = value,150
            )
        }
    }
    //type checks 
    private isMainPagePath(value:string):boolean{
        if(value === '/home') return true;
        else if(value === '/contact') return true;
        return false
    }

    private isAboutPageChildPath(value:string):boolean{
        if(value === '/resume') return true;
        else if(value === '/certificats') return true;
        else if(value === '/team') return true;
        return false
    }
}



//types

export type NavBarPageTab = '/home'|'/about'|'/blog'|'/services'|'/contact' 

export type NavBarPageSubTab = '/resume'|'/certificats'|'/team' 



export interface ISinglePageTabModel{
    key:NavBarPageTab ,
    name:string ,
    onClick:()=>void
}
export interface ISinglePageSubTabModel{
    key:NavBarPageSubTab ,
    name:string ,
    onClick:()=>void
}
export interface IMultiplePageTabModel{
    key:NavBarPageTab,
    name:string ,
    list:ISinglePageSubTabModel[]
}

export type NavBarPageTabModel = ISinglePageTabModel|IMultiplePageTabModel