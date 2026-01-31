
export class Scroling{
    public static scrollToTop(isSmooth:ScrollBehavior | undefined = 'smooth') {
        setTimeout(() => {
            window.scrollTo({ top: 0 , behavior:isSmooth });
        }, 100);
    }
}


export type Day = 'السبت'|'الأحد'|'الاثنين'|'الثلاثاء'|'الأربعاء'|'الخميس'|'الجمعة'
export type TimePeriod = 'ص'|'م'

export class DateTime{
    public static getDatesOfWeaklyDay(day:Day){
        var options: Intl.DateTimeFormatOptions = { weekday: 'short' };
        var date = new Date()
        var list :string[] = []
        var i =0 
        while(list.length < 5 && i < 31){
            if(date.toLocaleDateString('ar-EG',options) === day)list.push(date.toISOString().split('T')[0]);
            date.setDate(date.getDate()+1);
            i = i+1
        }
        

        return list
    }

    public static getDayFromShort(short:string){
        switch(short){
            case 'Sat':return 'السبت'
            case 'Sun':return 'الأحد'
            case 'Mon':return 'الاثنين'
            case 'Tue':return 'الثلاثاء'
            case 'Wed':return 'الأربعاء'
            case 'Thu':return 'الخميس'
            case 'Fri':return 'الجمعة'
            default:return ''
        }
    }
}

export class Essentials{
    public static EnterKeyPressHandling(event: React.KeyboardEvent<HTMLElement> , action:()=>void){
        if(event.key === 'Enter'){
            action();
        }
    }
}
